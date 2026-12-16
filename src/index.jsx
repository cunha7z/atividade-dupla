import './styles.css'
import { Link } from 'react-router-dom'
import principal from '../../assets/principal.jpg'

export default function SobrePage() {
    return (
        <main className="page page-sobre">
            <div className="page-content">
                <div className="sobre-texto">
                    <span className="eyebrow">Barbearia Dos Amigos</span>
                    <h1>Seja bem-vindo(a)!</h1>

                    <p> A Barbearia dos Amigos nasceu da ideia de unir a resenha e o ambiente descontraído de um encontro entre parceiros com o que há de mais moderno em cuidados masculinos. Aqui, cada atendimento é pensado para que você se sinta em casa enquanto renova o visual com precisão e estilo.
Somos especialistas em cortes da atualidade, do degradê (fade) alinhado aos estilos texturizados e clássicos modernos. Mais do que apenas cortar o cabelo ou fazer a barba, nosso propósito é oferecer uma pausa na rotina: um espaço de confiança, boa conversa e atendimento de primeira para você sair com a autoestima lá em cima. </p>
                    <div className="hero-actions">
                        <Link className="button-primary" to="/catalogo">Ver Catálogo</Link>
                        <Link className="button-secondary" to="/cadastro">Cadastrar</Link>
                    </div>
                </div>

               
            </div>
        </main>
    )
}
