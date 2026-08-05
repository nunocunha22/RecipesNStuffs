import React from "react";
import { Card, CardContent, Link } from "@mui/material";

export default function RecheioPistachio() {
    return (
        <div className="margin-top-32">
            <h1>Receita de recheio de pistáchio</h1>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para aproximadamente 55 a 65 macarrons</h3>
                    <h3>&#45;&#62; para aproximadamente 1 camada de bolo</h3>
                </li>
                <li>150gr de chocolate branco</li>
                <li>150gr de creme/pasta de pistáchio</li>
                <li>200ml de natas (35% de matéria gorda)</li>
                <li>1 colher de sobremesa de aroma de baunilha</li>
                <li>40 gr de manteiga sem sal</li>
                <li>5 folhas de gelatina (9/10gr)(só usar se for recheio para macarrons)</li>
            </ul>
            <ul>
                <li>
                    <h2>Preparação</h2>
                    <div className="prepTime">&#x1F552; <p>preparação: </p>15/20 min</div>
                    <div className="prepTime">&#x1F552; <p>arrefecimento:</p>1h30 a 3h30</div>
                    <div className="preservTime"><p>&#x2746;</p><p>conservação:</p>5 dias, no frigorifico </div>
                </li>
                <ol>
                    <li>Hidratar as folhas de gelatina em agua fria.</li>
                    <li>Juntar as natas e o chocolate branco, partido em pedaços, e o creme de pistáchio numa panela.</li>
                    <li>Aquecer a mistura, mas não deixar ferver.</li>
                    <li>Retirar do lume e mexer até o chocolate e o creme ficarem totalmente dissolvidos.</li>
                    <li>Acrescentar a folhas de gelatina e misturar muito bem até a gelatina ficar totalmente dissolvida.</li>
                    <li>Acrescentar o aroma de baunilha. Misturar bem.</li>
                    <li>Acrescentar a manteiga sem sal e mexer até ficar uma mistura homogénea</li>
                    <li>Embora seja um passo opcional, eu costumo passar a varinha mágica para emulsionar antes de levar ao frio.</li>
                    <li>Filmar ao contacto e levar ao frigorifico.</li>
                    <li>Para macarrons, ao fim de 3h30, a mistura já está um pouco firme e pode ser colocada num saco de pasteleiro para rechear os macarrons.</li>
                    <li>Para rechear bolos, ao fim de 1h30, o recheio já tem a consistência ideal para rechear</li>
                </ol>
            </ul>
            <ul>
                <li>
                    <h2>Galeria de imagens</h2>
                </li>
            </ul>
            {/* <div className="display-grid-pic">
                <Card>
                    <CardContent>
                        <Link href="../pictures/xxx .png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="..\pictures\xxx .png" alt="Recheio chocolate" />
                        </Link>
                        <h2>Recheio chocolate</h2>
                    </CardContent>
                </Card>
            </div> */}
        </div>
    )
};