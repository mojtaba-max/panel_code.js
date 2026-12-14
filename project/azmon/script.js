let n = 1;
let sts = 'stop';
document.getElementById('hdr').innerHTML = n + 's';
function a1() {
    if (sts === 'run') {
        document.getElementById('hdr').innerHTML = n + 's';
        n-=1;

        if (n===0) {
            document.getElementById('hdr').innerHTML = 1 + 's';
            window.alert("Please enter a number");
            clearInterval(set)
        }
    }

}

function a2(x) {
    sts = x;
}

function s1(z) {
    n = z;
    document.getElementById('hdr').innerHTML = n + 's';
}

let set
set = setInterval(a1, 1000)