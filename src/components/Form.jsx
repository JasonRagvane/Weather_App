
const Form = ({getWeather}) => {
    


    const handleClickSubmit = (e) => {
        e.preventDefault(); // Prevent the default form submission behavior
        const city = e.currentTarget.city.value.trim(); 
        getWeather(city);
    }



    return ( 
        <form onSubmit={handleClickSubmit}>
            <input type="text" name="city" placeholder="Enter city name"/>
            <button type="submit">Get Weather</button>
        </form>
     );
}

export default Form;