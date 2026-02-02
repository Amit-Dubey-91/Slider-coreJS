class ToastButton extends HTMLElement {
    constructor() {
        super();

    }
    connectedCallback() {
        this.variant = this.getAttribute('variant');
        this.msg = this.getAttribute('message');
        this.time = this.getAttribute('time');

        this.innerHTML = `
            <div class="toast">
                <h1>
                    ${this.variant}:${this.msg}
                </h1>
            </div>
        `;

        setTimeout(() => {
            this.remove()
        }, Number(this.time))
    }

}
customElements.define('toast-button', ToastButton);
