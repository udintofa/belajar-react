import { useState, useEffect } from 'react'

// Components
import Article from '../components/Article.jsx'

import dataArticle from '../data/article.json'
import Search from '../components/Search.jsx'


export default function Homepage (props) {
    
    const [article, setArticle] = useState(dataArticle)
    const [articleCount, setArticleCount] = useState(dataArticle.length)
    const [externalData, setExternalData] = useState([])

    const onSearchChange = (value) => {
        const filteredArticle = dataArticle.filter((article) =>  article.title.toLowerCase().includes(value.toLowerCase()) )
        setArticle(filteredArticle)
        setArticleCount(filteredArticle.length)
    }

    return (
        <>
            <h1>Halaman Utama</h1>
            <h2>Artikel Terbaru Minggu Ini Hanya terdapat disini. Berikut Artikelnya</h2>
            <Search onSearchChange={ onSearchChange } articleCount={articleCount} />
            {article.map((props, index) => (
                <Article key={ index } { ...props }/>
            ))}
        </>
    )
}