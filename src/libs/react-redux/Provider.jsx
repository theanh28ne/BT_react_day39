import Context from "./Context";

const ReduxProvider = ({ children, store }) => {
  return <Context.Provider value={store}>{children}</Context.Provider>;
};

export default ReduxProvider;
