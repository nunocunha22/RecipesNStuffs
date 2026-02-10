import { Card, CardContent, Link } from "@mui/material";
import React from "react";

export default function PanquecasBaconQueijo() {
    return (

        <div className="margin-top-32">
            <h1>Receita de Panquecas de queijo e bacon</h1>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para 15 mini panquecas</h3>
                </li>
                <ul>
                    <li>240gr de farinha</li>
                    <li>500ml de leite</li>
                    <li>200gr de bacon (fatiado, naco ou até em cubos)</li>
                    <li>2 ovos</li>
                    <li>15gr de fermento em pó (preferencialmente peneirada antes de usar)</li>
                    <li>200gr de queijo ralado</li>
                    <li>sal e pimenta a gosto</li>
                </ul>
            </ul>
            <ul>
                <li>
                    <h2>Preparação</h2>
                </li>
                <ol>
                    <li>Cortar o bacon em pedaços pequenos.</li>
                    <li>Juntar todos os ingredientes num liquidificador e bater até obter uma massa homogénea.</li>
                    <li>O bacon e o queijo poderão ainda ficar com pedacinhos, mas não interfere em nada e podem absolutamente ficar assim </li>
                    <li>Reservar umas 2h. Pode também ser usada de imediato, contudo a textura da panqueca não fica tão boa. </li>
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
                        <Link href="/pictures/panquecasBaconQueijo1.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\panquecasBaconQueijo1.png" alt="panquecas" />
                        </Link>
                        <h2>Panquecas</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/panquecasBaconQueijo2.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\panquecasBaconQueijo2.png" alt="panquecas" />
                        </Link>
                        <h2>Panquecas</h2>
                    </CardContent>
                </Card>
            </div>
        </div>
    )

};