
import './ContactUs.css'
import { useForm, ValidationError } from '@formspree/react';
import logo from '../../assets/Logo Humanitas.png'

export default function ContactUs() {
    const [state, handleSubmit] = useForm("xnpnvlgg");

    if (state.succeeded) {
        return (
            <div className="contact-success">
                <h2>¡Mensaje enviado!</h2>
                <p>Gracias por comunicarte con Humanitas. Te responderemos a la brevedad.</p>
            </div>
        );
    }

    return (
        <div className="contact-us">

            <section className="contact-us-section-logo">
                <img
                    src={logo}
                    alt="Logo Humanitas"
                    className="nav-logo-contact-us"
                />
            </section>

            <section className="contact-us-section-form">

                <div className="contact-us-header">
                    <h2>Contactanos</h2>
                    <p>Dejanos tu mensaje y te responderemos a la brevedad.</p>
                </div>

                <form onSubmit={handleSubmit} className="contact-us-form">

                    <label htmlFor="especialidad">Especialidad</label>
                    <select id="especialidad" name="especialidad">
                        <option value="sin especificar">Sin especificar</option>
                        <option value="trabajo social">Trabajo Social</option>
                        <option value="abogacia">Abogacía</option>
                        <option value="psicologia">Psicología</option>
                    </select>

                    <label htmlFor="email">Correo electrónico *</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="ejemplo@correo.com"
                        required
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} />

                    <label htmlFor="phone">Número telefónico *</label>
                    <input
                        id="phone"
                        type="tel"
                        name="phone"
                        placeholder="Tu número de teléfono"
                        required
                    />
                    <ValidationError prefix="Teléfono" field="phone" errors={state.errors} />

                    <label htmlFor="message">Dejanos tu mensaje *</label>
                    <textarea
                        id="message"
                        name="message"
                        placeholder="Escribí tu consulta..."
                        required
                    />
                    <ValidationError prefix="Mensaje" field="message" errors={state.errors} />

                    <button type="submit" disabled={state.submitting}>
                        {state.submitting ? 'Enviando...' : 'Enviar mensaje'}
                    </button>

                </form>
            </section>
        </div>
    );
}
