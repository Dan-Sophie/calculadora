export default function Pantalla({ valor }) {
    return (
        <div className="pantalla">
            {valor || "0"}
        </div>
    );
}