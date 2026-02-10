import { Card, CardContent, Link } from "@mui/material";
import React from "react";

export default function Tiramisu() {
    return (
        <div className="margin-top-32">
            <h1>Receita de Tiramisù de speculoos</h1>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para aproximadamente 6 a 8 pessoas</h3>
                </li>
                <ul>
                    <li>500gr de mascarpone</li>
                    <li>24 bolachas de champanhe</li>
                    <li>5 ovos</li>
                    <li>3 colheres de sopa de creme de sepculoos (para o creme)</li>
                    <li>1 colher de sobremesa de creme de speculoos (para dissolver no leite)</li>
                    <li>leite para humedecer as bolachas</li>
                    <li>30 a 50gr de açúcar</li>
                    <li>cacau ou chocolate em pó (para decorar)</li>
                </ul>
            </ul>
            <ul>
                <li>
                    <h2>Preparação</h2>
                    <div className="prepTime">&#x1F552; <p>preparação</p>30 a 40min</div>
                    <div className="prepTime">&#x1F552; <p>descanso:</p>6h (min)</div>
                </li>
                <ol>
                    <li>Aquecer o leite no microondas. Quando estiver bem quente juntar a colher de sobremesa de creme de speculoos. Mexer bem ate dissolver na totlidade. Reservar.</li>
                    <li>Separar as claras das gemas. Num recipiente, juntar as gemas e o mascarpone. Bater bem até incorporar ambos.</li>
                    <li>Acrescentar o creme de speculoos e bater até ficar uma mistura homogénea.</li>
                    <li>Bater as claras em castelo juntamente com o açúcar.</li>
                    <li>Acrescentar delicadamente as claras batidas à mistura de creme mascrapone.</li>
                    <li>Quando tudo estiver bem incorporado: é hora da montagem</li>
                    <li>Pode-se usar um recipiente grande, seja retangular ou quadrado. Ou até mesmo taças individuais.</li>
                    <li>No fundo desse recipiente colocar uma camada muito superficial de creme de mascarpone.</li>
                    <li>Mergulhar, uma a uma, as bolachas dentro do leite dentro do qual dissolvemos o creme de speculoos. </li>
                    <p className="nota"><strong>Nota: </strong>O "mergulho" deve ser rápido, apenas o suficiente para humedecer as bolachas. Se as bolachas ficarem demasiado molhadas, a sobremesa pode ficar demasiado líquida. No máximo, 2 segundos de mergulho para cada bolacha.</p>
                    <li>Dispôr uma camada de bolacha e outra de creme, até as bolachas acabarem. Lembrando que a ultima camadad deverá ser de creme.
                    </li>
                    <li>Decorar com cacau ou chocolate em pó ou até raspas de chocolate</li>
                    <li>Levar ao frigorifico por, no mínimo, 6h</li>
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
                        <Link href="/pictures/tiramiuSpeculoos1.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\tiramiuSpeculoos1.png" alt="Tiramisù" />
                        </Link>
                        <h2>Tiramisù Speculoos</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/tiramiuSpeculoos2.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\tiramiuSpeculoos2.png" alt="Tiramisù" />
                        </Link>
                        <h2>Tiramisù Speculoos</h2>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
};