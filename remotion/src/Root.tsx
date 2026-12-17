import { Composition } from "remotion";
import { ReelReservas, RESERVAS_DURATION } from "./ReelReservas";
import { ReelSenales, SENALES_DURATION } from "./ReelSenales";
import { ReelPedido, PEDIDO_DURATION } from "./ReelPedido";
import { ReelChecador, CHECADOR_DURATION } from "./ReelChecador";
import { ReelQuiz, QUIZ_DURATION } from "./ReelQuiz";
import { ReelCopiloto, COPILOTO_DURATION } from "./ReelCopiloto";
import { ReelNoche, NOCHE_DURATION } from "./ReelNoche";
import { ReelTienda, TIENDA_DURATION } from "./ReelTienda";
import { ReelCobros, COBROS_DURATION } from "./ReelCobros";
import { ReelFactura, FACTURA_DURATION } from "./ReelFactura";
import { ReelCierre, CIERRE_DURATION } from "./ReelCierre";
import "./brand";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="S2-R2-Reservas" component={ReelReservas} durationInFrames={RESERVAS_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S2-R7-Senales" component={ReelSenales} durationInFrames={SENALES_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S3-R4-Pedido" component={ReelPedido} durationInFrames={PEDIDO_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S3-R1-Checador" component={ReelChecador} durationInFrames={CHECADOR_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S3-R8-Quiz" component={ReelQuiz} durationInFrames={QUIZ_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S4-R6-Copiloto" component={ReelCopiloto} durationInFrames={COPILOTO_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S4-R10-Noche" component={ReelNoche} durationInFrames={NOCHE_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S5-R3-Tienda" component={ReelTienda} durationInFrames={TIENDA_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S5-R7-Cobros" component={ReelCobros} durationInFrames={COBROS_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="S5-R2-Factura" component={ReelFactura} durationInFrames={FACTURA_DURATION} fps={30} width={1080} height={1920} />
      <Composition id="FA-R1-Cierre" component={ReelCierre} durationInFrames={CIERRE_DURATION} fps={30} width={1080} height={1920} />
    </>
  );
};
