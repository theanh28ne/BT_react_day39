export const createStore = (reducer, preloadedState) => {
    //Lần đầu sẽ trả về state được nhận từ reducer(preloadedState)
    let state = reducer(preloadedState, { type: "theanh28ne" });
    const listeners = [];
    return {
        getState() {
            return state;
        },
        dispatch(action) {
            state = reducer(state, action);
            //báo cho các listener biết sate thay đổi
            listeners.forEach((listener) => listener());
        },
        subscribe(listener) {
            listeners.push(listener);
            return () => {
                //trả về hàm unsubscribe
                const index = listeners.indexOf(listener);
                if (index !== -1) {
                    listeners.splice(index, 1);
                }

            }
        }
    }

}