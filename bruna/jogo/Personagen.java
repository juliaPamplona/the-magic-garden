public class Personagen {
    public String nome;
    private int vida = 100;
    public boolean temArma = false;
    int Pos_X;
    int Pos_Y;
    public int getVida() {
        return vida;
    }

    public void setVida(int vida) {
        this.vida = vida;
    }
    public boolean estavivo = true;
    private double xp = 0;

    public double getXp() {
        return xp;
    }
    public void setXp(double xp) {
        this.xp = xp;
    }



    public int getMoedas() {
        return moedas;
    }

    public void setMoedas(int moedas) {
        this.moedas = moedas;
    }

    private int moedas = 0;

    public String defender(int dano){
        if (this.temArma){
            this.xp = (dano*0.5);
            return "Defendeu!";}
        this.vida -= dano;
        return "Perdeu vida";
    }

    public Personagen(String nome){
        this.nome = nome;
        this.vida = 100;
        this.xp = 0;
        this.moedas = 0;
        this.Pos_X = 0;
        this.Pos_Y = 0;
    }

    public void posicionarPlayer(int x, int y, String [][] tabuleiro){
        tabuleiro[x][y] = "♛";
    }
}
