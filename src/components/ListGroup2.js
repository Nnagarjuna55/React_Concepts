import { Fragment } from "react";

function ListGroup() {
    const items = [
        'new yark',
        'san fransisco',
        'Tokyo',
        'Londan',
        'paries'
    ]

    return (
        <>
            <h1>Hello</h1>
            {items.length === 0 && <p>No item found</p>}
            <ul className="list-group">
                {items.map((item, index) =>
                    <li className="list-group-item" key={item} onClick={() => console.log(item, index)}>{item}</li>
                )}

            </ul>
        </>
    );
}

export default ListGroup;