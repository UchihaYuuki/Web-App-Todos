import storage from './Util/storage.js'

const init = {
    todos: storage.get() || [],
    filter: 'all',
    filters: {
        all: () => true,
        active: todo => !todo.completed,
        completed: todo => todo.completed,
    },
    editIndex: null,
}

const actions = {
    add(state, title) {
        const todos = [...state.todos, { title, completed: false }]
        storage.set(todos)
        return { ...state, todos }
    },

    toggle(state, index) {
        const todos = state.todos.map((todo, i) =>
            i === index ? { ...todo, completed: !todo.completed } : todo
        )
        storage.set(todos)
        return { ...state, todos }
    },

    toggleAll(state, completed) {
        const todos = state.todos.map(todo => ({
            ...todo,
            completed
        }))
        storage.set(todos)
        return { ...state, todos }
    },

    destroy(state, index) {
        const todos = state.todos.filter((_, i) => i !== index)
        storage.set(todos)
        return { ...state, todos }
    },

    switchFilter(state, filter) {
        return { ...state, filter }   
    },

    clearCompleted(state) {
        const todos = state.todos.filter(state.filters.active)
        storage.set(todos)
        return { ...state, todos }
    },

    startEdit(state, index) {
        return { ...state, editIndex: index }
    },

}

export default function reducer(state = init, action, args) {
    return actions[action]
        ? actions[action](state, ...args)
        : state
}
