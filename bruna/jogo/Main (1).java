import java.util.Map;
import java.util.Random;
import java.util.Scanner;
public class Main {

    void main() {
        Scanner scan = new Scanner(System.in);
        Personagen player = new Personagen("Nicalau");
        Mapa mapa = new Mapa();
        Random random = new Random();
        String[][] tabuleiro = mapa.criartabuleiro(8, 8);
        String[][] tabuleiro_inicial = mapa.criartabuleiro(8, 8);

        System.out.println(player.nome);
        item saude = new item("Saúde");

        Map<String, String> elementos = Map.of("Saúde", "🫀", "Comida", "🥟", "Dindin", "💎", "Arma", "⚔️", "Especiais", "🔮");
        mapa.posicionarElementos(elementos.get("Dindin"), 16, random, tabuleiro);


        mapa.posicionarElementos(elementos.get("Saúde"), 5, random, tabuleiro);

        mapa.posicionarElementos(elementos.get("Comida"),10, random, tabuleiro);

        mapa.posicionarElementos(elementos.get("Arma"), 5, random, tabuleiro);

        mapa.posicionarElementos(elementos.get("Especiais"), 3, random, tabuleiro);

        while (true) {
            mapa.printtabuleiro(tabuleiro_inicial);
            System.out.println("Digite o valor da coluna e depois da linha.");
            int Posicao_coluna = scan.nextInt();
            int Posicao_linha = scan.nextInt();
            player.posicionarPlayer(Posicao_linha, Posicao_coluna, tabuleiro_inicial);
            if (Posicao_coluna < 0 || Posicao_coluna > 7){
                break;
            }
            if (Posicao_linha < 0 || Posicao_linha > 7){
                break;
            }
            if(!tabuleiro[Posicao_linha][Posicao_coluna].equals("🀆")){
                tabuleiro_inicial[Posicao_linha][Posicao_coluna] = tabuleiro[Posicao_linha][Posicao_coluna];
                if tabuleiro[Posicao_linha][Posicao_coluna].equals("Saúde"]){
                    item i = new item(tabuleiro[Posicao_linha][Posicao_coluna])
                }

            }
        }

        mapa.printtabuleiro(tabuleiro_inicial);
    }
}
