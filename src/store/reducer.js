import { ADD_TODO, DELETE_TODO, EDIT_TODO } from "./constants";

const initState = [];

const reducer = (state = initState, action) => {

    switch (action.type) {
        case ADD_TODO:
            return [
                ...state,
                action.payload
            ]
        case EDIT_TODO: {
            return state.map(todo =>
                todo.id === action.payload.id
                    ? { ...todo, text: action.payload.newText }
                    : todo
            )
        }
        case DELETE_TODO: {
            return state.filter(todo => todo.id !== action.payload);
        }

        default:
            return state;
    }
}

export default reducer;