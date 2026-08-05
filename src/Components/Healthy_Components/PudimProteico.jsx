import { Card, CardContent, Link } from "@mui/material";
import React from "react";

export default function PudimProteico() {
    return (

        <div className="margin-top-32">
            <h1>Receita de Pudim proteico</h1>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para 4 doses</h3>
                </li>
                <ul>
                    <li>5 ovos</li>
                    <li>215gr de iogurte grego light</li>
                    <li>85gr de leite em pó magro</li>
                    <li>1 colher de sopa de aroma de baunilha</li>
                    <li>25gr de eritriol (ou outro adoçante)</li>
                </ul>
            </ul>
            <ul>
                <li>
                    <h2>Preparação</h2>
                </li>
                <ol>
                    <li>Juntar todos os ingredientes num liquidificador e misturar tudo até obter um líquido homogéneo.</li>
                    <li>Verter um copinhos de sobremesa</li>
                    <li>Levar a banho maria numa panela por 30min</li>
                    <li>Deixar arrefecer antes de comer.</li>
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
                        <Link href="../pictures/pudimProteico1.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="..\pictures\pudimProteico1.png" alt="pudim Proteico" />
                        </Link>
                        <h2>Pudim Proteico</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="../pictures/pudimProteico2.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="..\pictures\pudimProteico2.png" alt="pudim Proteico" />
                        </Link>
                        <h2>Pudim Proteico</h2>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
};