import React, { useState } from 'react'

const Header = (props) => {
    const [count, setCount] = useState(props.age)
    const [names, setNames] = useState("")
    const [inputValue, setInputValue] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        setNames(inputValue)
        setInputValue("")
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type='text'
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder='Enter your Name'
                />
                <button type='submit'>Submit</button>
            </form>
            <h1>Name :- {names}</h1>
            <h1>Age :- {count}</h1>
            <button onClick={() => setCount(count + 5)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
    )
}

export default Header
