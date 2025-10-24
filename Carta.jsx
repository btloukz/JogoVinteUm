import { useState } from "react"

export default function Carta(props){
    let [exibicao, setExibicao] = useState(props.verso)
    let estadoBotao = false;

    function clickCarta(){
        props.carta.desabilitado = true
        setExibicao(props.carta.img)
        props.trataClickCarta(props.carta)
    }

    if(props.status || props.carta.desabilitado){
        estadoBotao = true;
    }

    return <>

        <button onClick={clickCarta} disabled={estadoBotao}>  <img src={exibicao} /></button>

    </>
}
