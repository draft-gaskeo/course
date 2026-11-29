const c=String.raw`
import sys, io, json, traceback, builtins

OUTPUT_LIMIT = 20000
SOURCE_NAME = "<user>"

class _LimitedWriter(io.StringIO):
    def __init__(self, limit):
        super().__init__()
        self._limit = limit

    def write(self, s):
        if self.tell() + len(s) > self._limit:
            raise RuntimeError(
                "Слишком большой вывод. Проверь, нет ли бесконечного цикла или лишних print()."
            )
        return super().write(s)

def _user_frames(tb):
    return [f for f in traceback.extract_tb(tb) if f.filename == SOURCE_NAME]

def _error_payload(exc):
    frames = _user_frames(getattr(exc, "__traceback__", None))
    line = frames[-1].lineno if frames else getattr(exc, "lineno", None)
    name = type(exc).__name__
    message = str(exc)
    kind = "runtime"

    if isinstance(exc, SyntaxError):
        kind = "syntax"
        line = exc.lineno
        message = exc.msg or message
    elif isinstance(exc, RuntimeError) and "Слишком большой вывод" in message:
        kind = "limit"

    if frames:
        formatted = (
            "Traceback (most recent call last):\n"
            + "".join(traceback.format_list(frames))
            + "".join(traceback.format_exception_only(type(exc), exc))
        )
    else:
        formatted = "".join(traceback.format_exception_only(type(exc), exc))

    return {
        "kind": kind,
        "name": name,
        "message": message,
        "line": line,
        "traceback": formatted,
    }

def _variable_snapshot(namespace):
    snapshot = {}
    for name, value in namespace.items():
        if name.startswith("_") or name == "__builtins__":
            continue
        if value is None or isinstance(value, (bool, int, float, str)):
            snapshot[name] = value
    return snapshot

def run_user(code, stdin_text):
    out = _LimitedWriter(OUTPUT_LIMIT)
    err = io.StringIO()
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr

    sys.stdin = io.StringIO(stdin_text or "")
    sys.stdout = out
    sys.stderr = err
    error = None
    namespace = {"__name__": "__main__", "__builtins__": builtins}

    try:
        try:
            compiled = compile(code, SOURCE_NAME, "exec")
        except BaseException as exc:
            error = _error_payload(exc)
        else:
            try:
                exec(compiled, namespace)
            except BaseException as exc:
                error = _error_payload(exc)
    finally:
        sys.stdin, sys.stdout, sys.stderr = old_stdin, old_stdout, old_stderr

    return json.dumps(
        {
            "stdout": out.getvalue(),
            "stderr": err.getvalue(),
            "error": error,
            "variables": _variable_snapshot(namespace),
        },
        ensure_ascii=False,
    )
`;let n=null,i=null,a="";async function o(s){s&&(a=s),!n&&(i||(i=(async()=>{n=await(await import(`${a.replace(/\/?$/,"/")}pyodide.js`)).loadPyodide({indexURL:a.replace(/\/?$/,"/"),stdout:()=>{},stderr:()=>{}}),n.runPython(c)})().catch(e=>{throw i=null,e})),await i)}async function d(s,e){if(!n)throw new Error("Python ещё не загружен.");const t=performance.now(),r=n.globals.get("run_user");if(!r)throw new Error("Не удалось подготовить среду Python.");try{const l=r(s,e);return{...JSON.parse(l),durationMs:Math.round(performance.now()-t)}}finally{r&&typeof r.destroy=="function"&&r.destroy()}}self.onmessage=async s=>{const e=s.data;try{if(e.type==="init"){await o(e.indexURL),self.postMessage({id:e.id,type:"ready"});return}if(e.type==="run"){await o(a);const t=await d(e.code,e.stdin);self.postMessage({id:e.id,type:"result",...t})}}catch(t){const r=t instanceof Error?t.message:String(t);self.postMessage({id:e.id,type:"error",message:r})}};
