import io
import json
import sys
import traceback
import builtins

OUTPUT_LIMIT = 20000
SOURCE_NAME = "<user>"


class LimitedWriter(io.StringIO):
    def __init__(self, limit):
        super().__init__()
        self.limit = limit

    def write(self, value):
        if self.tell() + len(value) > self.limit:
            raise RuntimeError("Слишком большой вывод")
        return super().write(value)


def error_payload(exc):
    frames = [
        frame
        for frame in traceback.extract_tb(getattr(exc, "__traceback__", None))
        if frame.filename == SOURCE_NAME
    ]
    line = frames[-1].lineno if frames else getattr(exc, "lineno", None)
    message = str(exc)
    kind = "runtime"
    if isinstance(exc, SyntaxError):
        kind = "syntax"
        line = exc.lineno
        message = exc.msg or message
    elif isinstance(exc, RuntimeError) and "Слишком большой вывод" in message:
        kind = "limit"
    return {
        "kind": kind,
        "name": type(exc).__name__,
        "message": message,
        "line": line,
        "traceback": "".join(traceback.format_exception_only(type(exc), exc)),
    }


def variable_snapshot(namespace):
    result = {}
    for name, value in namespace.items():
        if name.startswith("_") or name == "__builtins__":
            continue
        if value is None or isinstance(value, (bool, int, float, str)):
            result[name] = value
    return result


def run():
    payload = json.load(sys.stdin)
    code = payload["code"]
    stdin_text = payload.get("stdin", "")
    out = LimitedWriter(OUTPUT_LIMIT)
    err = io.StringIO()
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr
    sys.stdin = io.StringIO(stdin_text)
    sys.stdout = out
    sys.stderr = err
    error = None
    namespace = {"__name__": "__main__", "__builtins__": builtins}
    try:
        try:
            compiled = compile(code, SOURCE_NAME, "exec")
        except BaseException as exc:
            error = error_payload(exc)
        else:
            try:
                exec(compiled, namespace)
            except BaseException as exc:
                error = error_payload(exc)
    finally:
        sys.stdin, sys.stdout, sys.stderr = old_stdin, old_stdout, old_stderr
    json.dump(
        {
            "stdout": out.getvalue(),
            "stderr": err.getvalue(),
            "error": error,
            "variables": variable_snapshot(namespace),
        },
        sys.stdout,
        ensure_ascii=True,
    )


if __name__ == "__main__":
    run()

