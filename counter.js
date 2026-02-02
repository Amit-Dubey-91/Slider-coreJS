class CounterBtn extends HTMLElement{
    constructor(){
         super();
         this.count = 0;
    }
    connectedCallback(){
        this.innerHTML = `
        <button class="minus">-</button>
        <span class="count">Count:${this.count}</span>
        <button class="plus">+</button>
        `;

        this.querySelector('.minus').addEventListener('click',()=>{
            this.count--;
         this.querySelector('.count').innerHTML = this.count;
        });
        this.querySelector('.plus').addEventListener('click',()=>{
            this.count++;
         this.querySelector('.count').innerHTML = this.count;
        });      
    }
}
customElements.define('counter-btn',CounterBtn)

