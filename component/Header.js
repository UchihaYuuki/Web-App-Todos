import html from '../core.js'

function Header() {
    return html`
        <header class="header">
            <h1>Todos</h1>
            <input 
                class="new-todo" 
                placeholder="Cần phải làm gì?" 
                autofocus
                onkeyup="
                    if (event.keyCode === 13 && this.value.trim()) {
                        dispatch('add', this.value.trim())   
                        this.value = ''
                    }
                "
            >
        </header>
    `
}

export default Header
