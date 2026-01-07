function fibs(n) {
  if (n <= 0) {
    return
  } else if (n == 1) {
    return [0]
  } else if (n >= 2) {
    let a = 0
    let b = 1
    let c
    let seq = [a, b]
   
    for (let i = 2; i < n; i++) {
      c = a + b
      a = b
      b = c
      seq.push(c)
    }
    return seq
  }
}

function fibsRec(n, seq = [0, 1]) {
 
  if (n <= 0) {
    return
  } else if (n == 1) {
    return seq.slice(0, 1)
  } else if (n == 2) {
    return seq
  } else {
    seq.push(seq[seq.length - 2] + seq[seq.length - 1])
    return fibsRec(n - 1, seq)
  }
}

console.log(fibs(1))
console.log(fibs(5))
console.log(fibs(8))

console.log(fibsRec(1))
console.log(fibsRec(5))
console.log(fibsRec(8))