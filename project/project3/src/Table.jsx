import React, { useState } from "react";
import axios from 'axios';
import { useEffect } from "react";


function Table() {

    const [data, setData] = useState([])
    const Api = "https://dummyjson.com/quotes"

    const FetchData = async () => {
        let statement = await axios.get(Api)
        console.log('Api Data', statement?.data?.quotes)
        setData(statement.data.quotes)
    }

    useEffect(
        () => {
            FetchData()
        }, []
    );

    return (
        <>
            <h2>Data Table</h2>
            <table border={3}>
                <thead>
                    <tr>

                        <th>Num</th>
                        <th>Quote</th>
                        <th>Author</th>

                    </tr>

                </thead>

                <tbody>
                    {data.map((item, index) => (
                        <tr key={item.id || index}>
                            {Object.values(item).map((value, i) => (
                                <td key={i}>{value}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table >
        </>
    );

}
export default Table;