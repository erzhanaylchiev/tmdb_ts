import { AntdProviders } from "./providers/AntdProviders";
import { ReactQueryProviders } from "./providers/ReactQueryProviders";
import MainRoutes from "./router/MainRoutes";

const App = () => {
  return (
    <AntdProviders>
      <ReactQueryProviders>
        <MainRoutes />
      </ReactQueryProviders>
    </AntdProviders>
  );
};

export default App;
