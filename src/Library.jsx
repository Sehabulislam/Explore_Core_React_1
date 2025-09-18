 
 import Book from './Book'
 export default function Library({books}){
    return(
        <div>
            <h3>My national centeral Libraay</h3>
            <p>Books Collection : {books.length}</p>
            <p>address : </p>
            <ul>
                {
                    books.map(book => <Book book={book}></Book>)
                }
            </ul>
        </div>
    )
}