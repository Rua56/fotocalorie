import { IMMAGINI, srcSet, url, type NomeImmagine } from "../../lib/immagini";

// Foto vera da Commons, ritagliata dal contenitore (object-fit) così tutte hanno lo stesso trattamento.
export default function Foto({ nome, sizes, className, priorita }: { nome: NomeImmagine; sizes: string; className?: string; priorita?: boolean }) {
  const i = IMMAGINI[nome];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className ? `foto ${className}` : "foto"}
      src={url(i, 960)}
      srcSet={srcSet(i)}
      sizes={sizes}
      alt={i.alt}
      loading={priorita ? "eager" : "lazy"}
      fetchPriority={priorita ? "high" : undefined}
      decoding="async"
    />
  );
}
