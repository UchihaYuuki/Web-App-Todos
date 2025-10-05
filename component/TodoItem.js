import html from '../core.js'
import { connect } from '../store.js'
function TodoItem({ todo, index, editIndex }) {
    return html`
        <li class="${todo.completed ? 'completed' : ''}"${editIndex === index && 'editing'}>
            <div class="view">
                <input 
                    class="toggle" 
                    type="checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    onchange="dispatch('toggle', ${index})"
                >
                <label ondblclick="dispatch('startEdit', ${index})">${todo.title}</label>
                <button class="destroy" onclick="dispatch('destroy', ${index})"></button>
                <input class="edit" value="${todo.title}">
            </div>
        </li>
    `
}

export default connect()(TodoItem)
