export function LoadingState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4 text-center">
      <div>
        <div className="mx-auto mb-4 h-12 w-12 rounded-full border-4 border-calm-soft border-t-calm" />
        <p className="font-semibold text-muted">Carregando seu progresso...</p>
      </div>
    </div>
  );
}
