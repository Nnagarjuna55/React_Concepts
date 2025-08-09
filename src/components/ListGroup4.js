import { MouseEvent } from "react";

function ListGroup() {
    const items = [
        'new yark',
        'san fransisco',
        'Tokyo',
        'Londan',
        'paries'
    ]

    // Event handler
    const handleClick = (event: MouseEvent) => console.log(event);

    return (
        <>
            <h1>Hello</h1>
            {items.length === 0 && <p>No item found</p>}
            <ul className="list-group">
                {items.map((item, index) =>
                    // sinthetic base event
                    <li className="list-group-item-active" key={item} onClick={handleClick}>{item}</li>
                )}

            </ul>
        </>
    );
}

export default ListGroup;