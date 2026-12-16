import java.util.List;
import java.util.Random;

public class Mapa {
    public Mapa(){}

    public void posicionarElementos(String tipoElemento, int quantidade, Random random, String[][] tabuleiro){
        int linhas = tabuleiro.length;
        int colunas = tabuleiro[0].length;

        for (int i = 0; i <= quantidade; i++){

            int x = random.nextInt(linhas);
            int y = random.nextInt(colunas);
            tabuleiro[x][y] = tipoElemento;
        }
    }
    public String[][] criartabuleiro (int linha, int coluna){
        String [][] tabuleiro = new String [linha][coluna];
        for (int i = 0; i < linha; i++) {
            for (int j = 0; j < coluna; j++) {
                tabuleiro[i][j] = "🀆";
            }
        }
        return tabuleiro;
    }

    public void printtabuleiro(String[][] tabuleiro){
        List<String> letras = List.of ("A", "B", "C", "D", "E", "F", "G", "H");
        System.out.print(" ");
        for(int l = 0; l < tabuleiro[0].length; l++){
            System.out.print(" " + letras.get(l) + "");
        }
        System.out.println(" ");
        for (int i = 0; i<tabuleiro.length; i++){
            System.out.print(i+1 + ". ");
            for (int j = 0; j< tabuleiro[i].length; j++){
                System.out.print(tabuleiro[i][j]+ " ");
            }
            System.out.println(" ");
        }
    }

}
