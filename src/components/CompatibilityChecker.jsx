import CompatibilityForm from "./CompatibilityForm";
import "../styles/Compatibilitychecker.css";
export default function CompatibilityChecker() {

    return (

        <section className="compatibility-checker">

            <h2>Compatibility Checker</h2>

            <p>
                Save your PC specifications once and compare them with every game.
            </p>

            <CompatibilityForm />

        </section>

    );

}