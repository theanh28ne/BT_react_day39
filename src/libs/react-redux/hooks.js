/* eslint-disable react-hooks/exhaustive-deps */
import { useContext, useEffect, useState } from "react"
import Context from "./Context"

const useStore = () => {
    const store = useContext(Context);
    if (store === undefined) {
        throw new Error("Could not find react-redux context value; please ensure the component is wrapped in a ")
    }
    return store;
}

const useDispatch = () => {
    const store = useStore();
    if (store === undefined) {
        throw new Error("Could not find react-redux context value; please ensure the component is wrapped in a ")
    }
    return store.dispatch;
}

const useSelector = (selector) => {
    const store = useStore();

    // 1. Lấy selectedValue ban đầu
    const [selected, setSelected] = useState(() => selector(store.getState()));

    useEffect(() => {
        let prevState = store.getState();
        let prevSelected = selected;

        const unsubscribe = store.subscribe(() => {
            const currentState = store.getState();

            // 2. Cảnh báo nếu state giống nhau nhưng selector trả ra object mới
            if (Object.is(prevState, currentState)) {
                const newSelected = selector(currentState);
                if (!Object.is(prevSelected, newSelected)) {
                    console.warn(
                        "Selector unknown returned a different result when called with the same parameters. This can lead to unnecessary rerenders."
                    );
                }
                return;
            }

            
            const newSelected = selector(currentState);

            
            if (!Object.is(prevSelected, newSelected)) {
                prevSelected = newSelected;
                prevState = currentState;
                setSelected(newSelected);
            }
        });

        return unsubscribe;
    }, [store, selector]);

    return selected;
};

export {useStore, useSelector, useDispatch};