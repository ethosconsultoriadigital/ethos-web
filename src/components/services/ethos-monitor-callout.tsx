import { ExternalLink } from "@/components/external-link";
import {
  ETHOS_MONITOR_CLIPPING_URL,
  ETHOS_MONITOR_HOME_URL,
  ETHOS_MONITOR_MEDIA_URL,
  ETHOS_MONITOR_PRICING_URL,
} from "@/lib/ethos-monitor";

/** Bloque visible en el servicio de monitoreo: la oferta vive en Ethos Monitor. */
export function EthosMonitorCallout() {
  return (
    <div className="rounded-xl border border-border/50 bg-card/30 p-5 md:p-6">
      <p className="text-xs font-medium tracking-[0.2em] text-ethos-gold uppercase">
        Plataforma
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-ethos-white">
        Ethos Monitor
      </h2>
      <p className="mt-4 text-base leading-relaxed text-ethos-muted md:text-lg">
        Este servicio se ofrece a través de la{" "}
        <ExternalLink href={ETHOS_MONITOR_HOME_URL}>
          plataforma de monitoreo de medios Ethos Monitor
        </ExternalLink>
        . En ella puede consultar el{" "}
        <ExternalLink href={ETHOS_MONITOR_MEDIA_URL}>
          monitoreo de medios
        </ExternalLink>
        , el{" "}
        <ExternalLink href={ETHOS_MONITOR_CLIPPING_URL}>
          press clipping
        </ExternalLink>{" "}
        y los{" "}
        <ExternalLink href={ETHOS_MONITOR_PRICING_URL}>precios</ExternalLink>{" "}
        publicados en la plataforma.
      </p>
    </div>
  );
}
