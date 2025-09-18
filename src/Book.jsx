
export default function Book ({book}){
    console.log(book);
    return <li> Name: {book.bookName} -  Price: {book.price} </li>
}