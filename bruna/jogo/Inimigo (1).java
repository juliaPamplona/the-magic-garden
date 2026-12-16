public class Inimigo {
    public int dano;
    public String nome;
    public void atacar(Personagen personagen){
        personagen.defender(dano);
    }
    public int vidas;
    public Inimigo (String nome, int dano) {
        this.nome = nome;
        this.dano = dano;
    }
}
