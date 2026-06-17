export default function Boton({ texto, alPresionar, clase }) {
    return (
        <button className={`btn ${clase}`} onClick={() => alPresionar(texto)}>
            {texto}
        </button>
    );
}