import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { IframeAccessGate } from "./iframe/IframeAccessGate";

function App() {
  return (
    <ErrorBoundary>
      <IframeAccessGate>
        <RouterProvider router={router} />
      </IframeAccessGate>
    </ErrorBoundary>
  );
}

export default App;
