import { useNavigate } from 'react-router-dom';
import style from './newProducts.module.css'
import { useState } from 'react';
import Footer from '../footer/footer';

export default function NewProducts() {
    const [formData, setFormData] = useState({
        nome: '',
        descricao: '',
        mensagem: '',
        preco: '',
        imagem: null,
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append('Titulo', formData.nome);
        data.append('Descricao', formData.descricao);
        data.append('Mensagem', formData.mensagem);
        data.append('Preco', formData.preco);
        data.append('ImagemUrl', formData.imagem);

        try {
            const response = await fetch('http://localhost:5290/doces/save', {
                method: 'POST',
                body: data,
                credentials: 'include',
            });

            const result = await response.json();
            if (response.ok) {
                alert('Produto adicionado com sucesso!');
                navigate("/produtos");
            } else {
                alert('Erro: ' + (result.message || 'Não foi possível salvar'));
            }
        } catch (err) {
            console.error(err);
            alert('Erro ao salvar o produto');
        }
    };

    return (
        <>
            <div className={style.newProducts}>
                <button 
                    type="button" 
                    className={style.btnBackTop} 
                    onClick={() => navigate(-1)}
                >
                    Voltar
                </button>

                <h1>Doces da Lu</h1>
                <p>Adicione novos produtos à sua lojinha virtual</p>

                <div className={style.newProductsContainer}>
                    <div className={style.newProductsForm}>
                        <h2>Novo Produto</h2>
                        <form onSubmit={handleSubmit}>
                            <div className={style.campo}>
                                <label htmlFor="nome">Nome do Produto</label>
                                <input type="text" id="nome" name="nome" onChange={handleChange} />
                            </div>
                            <div className={style.campo}>
                                <label htmlFor="descricao">Descrição</label>
                                <textarea id="descricao" name="descricao" onChange={handleChange}></textarea>
                            </div>
                            <div className={style.campo}>
                                <label htmlFor="mensagem">Mensagem</label>
                                <input type='text' id="mensagem" name="mensagem" onChange={handleChange}></input>
                            </div>
                            <div className={style.campo}>
                                <label htmlFor="preco">Preço</label>
                                <input placeholder="Ex: 5.99 kg ou 5.99" type="text" id="preco" name="preco" onChange={handleChange} />
                            </div>
                            <div className={style.campo}>
                                <label htmlFor="imagem">Imagem</label>
                                <input type="file" id="imagem" name="imagem" onChange={handleChange} />
                            </div>
                            <div className={style.buttons}>
                                <button type="submit" className={style.btnAdd}>Adicionar Produto</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
