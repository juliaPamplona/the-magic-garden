public class Personagem {

    public String nome;
    public boolean armed;
    private int vida;
    int x = 0;
    int y = 0;
    public int getVida() {
        return vida;
    }
    public void setVida(int vida) {
        this.vida = vida;
    }
    public boolean abstracted = false;
    private int XP = 0;
    public int getXP() {
        return XP;
    }

    public void setXP(int XP) {
        this.XP = XP;
    }
    private int coins = 0;
    public int getCoins() {
        return coins;
    }

    public void setCoins(int coins) {
        this.coins = coins;
    }

    public Personagem(String nome){

        this.nome = nome;
        this.vida = 100;
        this.XP = 0;
        this.coins = 0;
        this.armed = false;
        this.x = 0;
        this.y = 0;
    }
public String Defender(int dano){


        if (this.armed){

            return "Attack saved: +50XP";
        }
        this.vida -= dano;
        return String.format("Was attacked: -%d health",dano);
    }

   ;
    public void posicionarPlayer(int x, int y, String [][] Tabuleiro){

        Tabuleiro[x][y] = "🧑🏽‍💼";
    }
}
