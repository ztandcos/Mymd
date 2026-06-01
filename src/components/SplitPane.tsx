import { Allotment } from "allotment";
import "allotment/dist/style.css";

interface SplitPaneProps {
  children: [React.ReactNode, React.ReactNode];
}

export function SplitPane({ children }: SplitPaneProps) {
  return (
    <Allotment defaultSizes={[50, 50]}>
      <Allotment.Pane minSize={200}>{children[0]}</Allotment.Pane>
      <Allotment.Pane minSize={200}>{children[1]}</Allotment.Pane>
    </Allotment>
  );
}
