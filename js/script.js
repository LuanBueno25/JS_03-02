function red() {

    const qua1 = document.createElement("div");

    qua1.classList.add("quadrado2");

    document.body.appendChild(qua1);

}

function blue() {

    const qua1 = document.createElement("div");

    qua1.classList.add("quadrado1");

    document.body.appendChild(qua1);

}

function add(){

    const quad = document.createElement("div");

    quad.classList.add("container");
    quad.classList.add("inner-box");

    document.body.appendChild(quad);

}

function b1() {

    document.body.classList.add("tipo1");

}

function b2() {

    document.body.classList.add("tipo2");

}

function b3() {

    document.body.classList.add("tipo3");

}

function remover(){

    document.body.classList.remove("tipo1");

    document.body.classList.remove("tipo2");

    document.body.classList.remove("tipo3");

}