import java.util.List;
import java.util.Objects;

public class item {
    List<String> itens = List.of("Arma","Comida", "Dindin", "Saude", "Especiais");
    public String tipo;
    public void pegouArma(Personagen personagen){
        personagen.temArma = true;
    }
    public void PegouComida (Personagen personagen){
        int vidaAtual = personagen.getVida();
        personagen.setVida(vidaAtual += 5);
    }

    public void Saude (Personagen personagen){
        int vidaAtual = personagen.getVida();
        personagen.setVida(vidaAtual += 25);
    }

    public void Dinheiro (Personagen personagen){
        int Dindin = personagen.getMoedas();
        personagen.setMoedas(Dindin+=15);
    }
    public item(String tipo){
        for (String iten : itens) {
            if (Objects.equals(iten, tipo)){
                this.tipo = tipo;
            }
        }

    }
}

