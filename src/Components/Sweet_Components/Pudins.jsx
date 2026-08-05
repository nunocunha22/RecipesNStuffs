import { Box, Card, CardContent, Link, Tab, Tabs } from "@mui/material";
import React from "react";

export default function Pudins() {
    const [value, setValue] = React.useState('1');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    return (
        <div className="margin-top-32">
            <h1>Receita de Pudins</h1>
            <Box>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="secondary tabs example"
                >
                    <Tab value="1" label="Pudim Pipocas" />
                    <Tab value="2" label="Pudim Speculoos" />
                </Tabs>
            </Box>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para aproximadamente 6 doses </h3>
                </li>
                <Box hidden={value !== "1"}>
                    <ul>
                        <ul>
                            <li>120gr de pipocas doces</li>
                            <li>2 ovos</li>
                            <li>500ml de leite</li>
                            <li>200ml de natas</li>
                            <li>5gr de maizena</li>
                            <li>30gr de açúcar (opcional)</li>
                        </ul>
                    </ul>
                </Box>
                <Box hidden={value !== "2"}>
                    <ul>
                        <ul>
                            <li>100gr de bolachas speculoos</li>
                            <li>50gr a 80gr de açúcar</li>
                            <li>2 ovos</li>
                            <li>500ml de leite</li>
                            <li>200ml de natas</li>
                            <li>5gr de maizena</li>
                        </ul>
                    </ul>
                </Box>
            </ul>
            <Box hidden={value !== "1"}>
                <ul>
                    <li>
                        <h2>Preparação</h2>
                        <div className="prepTime">&#x1F552; <p>preparação: </p>15min</div>
                        <div className="prepTime">&#x1F552; <p>arrefecimento:</p>2h (min) </div>
                        <div className="preservTime"><p>&#x2746;</p><p>conservação:</p>5 dias, no frigorifico </div>
                    </li>
                    <ol>
                        <li>Triturar as pipocas. Peneirar se não se quiser um pudim com pedacinhos.</li>
                        <li>Colocar todos os ingredientes numa panela e misturar bem para que não haja grumos.</li>
                        <li>Levar a fogo médio e mexer para que não agarre ao fundo do tacho.</li>
                        <li>Quando começar a engrossar pode desligar o lume e deitar em formas individuais</li>
                        <li>Se se quiser uma textura mais densa, pode deixar em fogo médio um pouco mais de tempo e sempre sem parar de mexer.</li>
                    </ol>
                </ul>
            </Box>
            <Box hidden={value !== "2"}>
                <ul>
                    <li>
                        <h2>Preparação</h2>
                        <div className="prepTime">&#x1F552; <p>preparação: </p>15min</div>
                        <div className="prepTime">&#x1F552; <p>arrefecimento:</p>2h (min) </div>
                        <div className="preservTime"><p>&#x2746;</p><p>conservação:</p>5 dias, no frigorifico </div>
                    </li>


                    <ol>
                        <li>Triturar as bolachas até não haver mais pedaços.</li>
                        <li>Colocar todos os ingredientes numa panela e misturar bem para que não haja grumos.</li>
                        <li>Levar a fogo médio e mexer para que não agarre ao fundo do tacho.</li>
                        <li>Quando começar a engrossar pode desligar o lume e deitar em formas individuais</li>
                        <li>Se se quiser uma textura mais densa, pode deixar em fogo médio um pouco mais de tempo e sempre sem parar de mexer.</li>
                    </ol>
                </ul>
            </Box>
            <ul>

            </ul>
            <ul>
                <li>
                    <h2>Galeria de imagens</h2>
                </li>
            </ul>
            <div className="display-grid-pic">
                <Card>
                    <CardContent>
                        <Link href="/pictures/pudimPipoca1.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\pudimPipoca1.png" alt="Pudim" />
                        </Link>
                        <h2>Pudim Pipoca</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/pudimPipoca2.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\pudimPipoca2.png" alt="Pudim" />
                        </Link>
                        <h2>Pudim Pipoca</h2>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
};