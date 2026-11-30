import { Box, Card, CardContent, Link, Tab, Tabs } from "@mui/material";
import React from "react";


export default function Brownies() {
    const [value, setValue] = React.useState('1');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (

        <div className="margin-top-32">
            <h1>Receita de Brownie</h1>
            <Box>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="secondary tabs example"
                >
                    <Tab value="1" label="Brownie de Chocolate" />
                    <Tab value="2" label="Brownie de Limão" />
                </Tabs>
            </Box>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para forma de 25 cm x 21 cm</h3>
                </li>


                <Box hidden={value !== "1"}>
                    <ul>
                        <li>
                            <h3>Brownie de Chocolate</h3></li>
                        <ul>
                            <li> 4 ovos</li>
                            <li>100gr de açucar refinado</li>
                            <li>100g de manteiga</li>
                            <li>200g de chocolate leite ou negro</li>
                            <li>100gr de chocolate em pó</li>
                            <li>140gr de farinha de trigo</li>
                            <li>Pitada de sal</li>
                        </ul>
                    </ul>
                </Box>
                <Box hidden={value !== "2"}>
                    <ul>
                        <li>
                            <h3>Brownie de Limão</h3></li>
                        <ul>
                            <h3>Massa</h3>
                            <li>180 g de manteiga sem sal derretida.</li>
                            <li>200 g de açúcar branco. </li>
                            <li>3 ovos M</li>
                            <li>Raspa de 3 limões</li>
                            <li>45 ml de sumo de limão (cerca de 3 colheres de sopa)</li>
                            <li>195gr de farinha de trigo</li>
                            <li>Pitada de sal</li>
                            <h3>Cobertura</h3>
                            <li>100 g de açúcar em pó</li>
                            <li>2 a 3 colheres de sopa de sumo de limão. Adicionadas aos poucos até formar uma calda espessa.</li>
                        </ul>
                    </ul>
                </Box>

            </ul>
            <ul>
                <li>
                    <h2>Preparação</h2>
                </li>
                <Box hidden={value !== "1"} p={2}>
                    <ul>
                        <li>
                            <h3>Brownie de Chocolate</h3>
                            <div className="prepTime">&#x1F552; <p>preparação + forno: </p>15 a 20min</div>
                        </li>
                        <ol>
                            <li>Pré-aqueça o forno a 170ºC</li>
                            <li>Coloque todos os ovos num recipiente e bata um pouco.</li>
                            <li>Despeje o açúcar e bata bem.</li>
                            <li>Noutro recipiente, coloque o chocolate picado e a manteiga, e derreta.</li>
                            <li>Espere arrefecer um pouco e coloque todo o chocolate e manteiga na mistura de ovos e açúcar.</li>
                            <li>Mexa bem e em seguida acrescente o chocolate em pó, o sal e a farinha de trigo.</li>
                            <li>Misture bem até que tudo fique com a cor do chocolate.</li>
                            <li>Despeje a massa numa forma forrada com papel vegetal</li>
                            <li>Leve ao forno a 170ºC (sem ventoinha) por 25 a 28 min </li>
                        </ol>
                    </ul>
                </Box>
                <Box hidden={value !== "2"} p={2}>
                    <ul>
                        <li>
                            <h3>Brownie de Limão</h3>
                            <div className="prepTime">&#x1F552; <p>preparação + forno: </p>15 a 20min</div>
                        </li>
                        <ol>
                            <li>Junte o açucar e as raspas de limão. Esfregar um no outro para libertar o aroma de limão no açúcar</li>
                            <li>Pré-aqueça o forno a 170ºC</li>
                            <li> Mistura a manteiga, o açúcar e as raspas de limão numa taça até ficar homogéneo (sem bater demasiado para não incorporar muito ar).</li>
                            <li>Junta os ovos um a um e envolve bem, adicionando depois o sumo de limão.</li>
                            <li> Incorpora a farinha e o sal suavemente com uma espátula até desaparecerem os grumos.</li>
                            <li>Despeje a massa numa forma forrada com papel vegetal</li>
                            <li> Leva ao forno por 25 a 30 minutos a 170°C sem ventoinha, até as bordas ficarem ligeiramente douradas e o centro firme mas ainda húmido</li>
                            <li>Numa tigela misturar o açúcar em pó e o sumo de limão até obter um creme homogéneo.</li>
                            <li>Deixa arrefecer completamente o brownie antes de espalhar o glacé por cima.</li>
                        </ol>
                    </ul>
                </Box>
            </ul>
            <ul>
                <li>
                    <h2>Galeria de imagens</h2>
                </li>
            </ul>
            {/* <div className="display-grid-pic">
                <Card>
                    <CardContent>
                        <Link href="/pictures/piocasVerdes.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\piocasVerdes.png" alt="Pipocas verdes" />
                        </Link>
                        <h2>Pipocas verdes</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/pipocasDoces.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\pipocasDoces.png" alt="Pipocas Doces" />
                        </Link>
                        <h2>Pipocas doces</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/pipocas_coloridas.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\pipocas_coloridas.png" alt="pipocas coloridas" />
                        </Link>
                        <h2>Pipocas coloridas</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/testeGota.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\testeGota.png" alt="Ponto teste gota" />
                        </Link>
                        <h2>Teste gota</h2>
                    </CardContent>
                </Card>
            </div> */}
        </div>
    )

};