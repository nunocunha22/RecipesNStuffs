import { Card, CardContent, Link } from "@mui/material";
import React from "react";

export default function PaoAlho() {
    return (

        <div className="margin-top-32">
            <h1>Receita de Pão de alho</h1>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para forma de 26 cm x 12 cm</h3>
                </li>
                <ul>
                    <h3>Massa:</h3>
                    <li>270gr de leite</li>
                    <li>5 a 6 gr de fermento de padeiro seco</li>
                    <li>15gr de açúcar refinado</li>
                    <li>390gr de farinha</li>
                    <li>45gr de manteiga amolecida (temperatura ambiente)</li>
                    <li>1 colher de chá de sal</li>
                    <h3>Manteiga:</h3>
                    <li>100gr de manteiga derretida</li>
                    <li>1 cabeça de alho (6 ou 7 dentes para um sabor menos intenso)</li>
                    <li>salsa picada a gosto (opcional)</li>
                    <li>150gr de bacon fumado (opcional)</li>
                    ou
                    <li>150gr de presunto (opcional)</li>
                    ou
                    <li>150gr de queijo ralado (opcional)</li>
                </ul>
            </ul>
            <ul>
                <li>
                    <h2>Preparação</h2>
                    <div className="prepTime">&#x1F552; <p>preparação + forno: </p>50 a 60 min</div>
                    <div className="prepTime">&#x1F552; <p>descanso da massa:</p>2h no total</div>
                </li>
                <ol>
                    <li>Numa taça, misturar o fermento, o açúcar e o leite morno. Esperar uns 5 a 10 min. Adicionar a farinha e misturar até ficar incorporada.</li>
                    <li>Juntar a manteiga amolecida e o sal. Amassar com as mão até obter uma massa lisa e elástica.</li>
                    <li>Tapar e deixar levedar durante 1 hora e meia, ou até duplicar de tamanho.</li>
                    <li>Cortar o bacon em pedaços e frite-o ligeiramente numa frigideira. Coloca sobre papel absorvente e deixa arrefecer.</li>
                    <li>Numa frigideira, derreta a manteiga com o alho picado e a salsa.</li>
                    <li>Depois da massa ter levedado, cortar a massa em pequenos pedaços e fazer bolinhas com eles. Passar cada pedaço pela mistura de manteiga de alho.</li>
                    <li>Colocar tudo numa forma retangular forrada com papel vegetal. Colocar o bacon (ou ou presunto ou o queijo) por cima da primeira camada de bolinhas.</li>
                    <li>Repetir o processo para a segunda camada. E deixar um pouco de manteiga com alho para pincelar depois do cozimento</li>
                    <li>Tapar e deixar levedar mais 20 a 30 minutos.</li>
                    <li>Levar ao forno pré-aquecido a 175 °C durante 25 a 30 minutos (sem ventoinha), até ficar douradinho.</li>
                    <li>Retirar do forno e pincelar com o resto da manteiga. Cobrir com um pano de cozinha até ficar morno.</li>
                </ol>
            </ul>
            <ul>
                <li>
                    <h2>Galeria de imagens</h2>
                </li>
            </ul>
            <div className="display-grid-pic">
                <Card>
                    <CardContent>
                        <Link href="../pictures/PaoAlho1.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="..\pictures\PaoAlho1.png" alt="Pão de alho" />
                        </Link>
                        <h2>Pães antes de cozer</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="../pictures/PaoAlho2.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="..\pictures\PaoAlho2.png" alt="Pão de alho" />
                        </Link>
                        <h2>Pães de alho</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="../pictures/PaoAlho3.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="..\pictures\PaoAlho3.png" alt="Pão de alho" />
                        </Link>
                        <h2>Interior do pão</h2>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
};