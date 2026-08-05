import { Box, Card, CardContent, Link, Tab, Tabs } from "@mui/material";
import React from "react";

export default function Panquecas() {
    const [value, setValue] = React.useState('1');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    return (
        <div className="margin-top-32">
            <h1>Receita de Panquecas</h1>
            <Box>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="secondary tabs example"
                >
                    <Tab value="1" label="Panquecas de Framboesa" />
                    <Tab value="2" label="Panquecas Prozis" />
                </Tabs>
            </Box>
            <ul>
                <li>
                    <h2>Ingredientes</h2>
                    <h3>&#45;&#62; para aproximadamente 15 mini panquecas</h3>
                </li>
                <Box hidden={value !== "1"}>
                    <ul>
                        <li>
                            <h3>Panquecas de framboesa</h3></li>
                        <ul>
                            <li>130ml de leite</li>
                            <li>2 ovos</li>
                            <li>180gr de framboesas (congeladas ou frescas)</li>
                            <li>180gr de farinha</li>
                            <li>8gr de fermento em pó</li>
                            <li>15gr de manteiga derretida (opcional)</li>
                            <li>15gr de açúcar (opcional)</li>
                        </ul>
                    </ul>
                </Box>
                <Box hidden={value !== "2"}>
                    <ul>
                        <li>
                            <h3>Panquecas prozis</h3></li>
                        <ul>
                            <li>125gr de whey</li>
                            <li>10gr de fermento</li>
                            <li>200ml de leite</li>
                            <li>2 ovos</li>
                        </ul>
                    </ul>
                </Box>
            </ul>
            <Box hidden={value !== "1"}>
                <ul>
                    <li>
                        <h2>Preparação</h2>
                        <div className="prepTime">&#x1F552; <p>preparação</p>10min</div>
                        <div className="prepTime">&#x1F552; <p>descanso:</p>idealmente 2h, mas pode ser usado de imediato </div>
                    </li>
                    <ol>
                        <li>Se usar framboesas congeladas, descongelé-las e triturá-las (peneirar se não se quiser um creme sem sementes). Fazer o mesmo processo para as framboesas frescas caso pretenda.</li>
                        <li>Num liquidificador bater todos os ingredientes até obter uma mistura líquida e homogénea.</li>
                        <li>Colocar num recipiente e tapá-lo.</li>
                        <li>Levar ao frigorifico por, no mínimo, 2h.</li>
                        <li>Mesmo podendo ser usado imediatamnte, a textura depois de deixar a massa descansar é muito mais agradavél. </li>
                    </ol>
                </ul>
            </Box>
            <Box hidden={value !== "2"}>
                <ul>
                    <li>
                        <h2>Preparação</h2>
                        <div className="prepTime">&#x1F552; <p>preparação</p>10min</div>
                        <div className="prepTime">&#x1F552; <p>descanso:</p>idealmente 2h, mas pode ser usado de imediato </div>
                    </li>
                    <ol>
                        <li>Num liquidificador bater todos os ingredientes até obter uma mistura líquida e homogénea.</li>
                        <li>Colocar num recipiente e tapá-lo.</li>
                        <li>Levar ao frigorifico por, no mínimo, 2h.</li>
                        <li>Mesmo podendo ser usado imediatamnte, a textura depois de deixar a massa descansar é muito mais agradavél. </li>
                    </ol>
                </ul>
            </Box>
            <ul>
                <li>
                    <h2>Galeria de imagens</h2>
                </li>
            </ul>
            <div className="display-grid-pic">
                <Card>
                    <CardContent>
                        <Link href="/pictures/panquecasFramboesa2.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\panquecasFramboesa2.png" alt="Panquecas framboesa" />
                        </Link>
                        <h2>Panquecas framboesa</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/panquecasFramboesa3.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\panquecasFramboesa3.png" alt="Panquecas framboesa" />
                        </Link>
                        <h2>Panquecas framboesa</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/panquecasFramboesa1.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\panquecasFramboesa1.png" alt="Panquecas framboesa" />
                        </Link>
                        <h2>Panquecas framboesa</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/panquecasProzis2.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\panquecasProzis2.png" alt="Donuts" />
                        </Link>
                        <h2>Panquecas Prozis</h2>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link href="/pictures/panquecasProzis1.png" rel="noopener noreferrer">
                            <img className="listPictureComponents" src="\pictures\panquecasProzis1.png" alt="Donuts" />
                        </Link>
                        <h2>Panquecas Prozis</h2>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
};