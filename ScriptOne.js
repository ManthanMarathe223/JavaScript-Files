function rev(){

    let n = Number(document.getElementById('num').value);

    let rev = 0

    while (n > 0){
        let digit = n % 10 ;
        rev = (rev*10) + digit;
        n = Math.floor(n/10);
    }

    document.getElementById('res').innerHTML = rev;
}