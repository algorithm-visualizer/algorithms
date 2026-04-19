// Run on https://algorithm-visualizer.org/

// import visualization libraries {
const { Tracer, Array1DTracer, ChartTracer, LogTracer, Randomize, Layout, VerticalLayout } = require('algorithm-visualizer');
// }

// Define tracer variables {
const chart = new ChartTracer();
const chart_T = new ChartTracer();
const tracer = new Array1DTracer();
const tracer_T = new Array1DTracer();
const logger = new LogTracer();
const stream_logger = new LogTracer();
Layout.setRoot(new VerticalLayout([chart, tracer_T, stream_logger]));
// Layout.setRoot(new VerticalLayout([chart, tracer_T, logger, stream_logger])); // *uncomment this line to see indexes actual values at runtime*
// }

// Define working variables
let N = 256;                    // <--- set here desired S size (default 256)
const S = Array(N);
const T = Array(N);
const secret = [];    
const key = "Key";              // <-- set here secret key (any keysize <=N)
for(let i=0; i<key.length; i++) {
    secret[i] = key.charCodeAt(i);  // ASCII conversion
}
const STREAMSIZE = 15;          // <-- set here the keystream size (numbers to be generated)
const plaintext = ""   
// + "Plaintext"                // <-- *[OPTIONAL]: uncomment to encrypt (XOR) with generated keystream* 
var j = 0;
var i = 0;
let k = []; 




// STEP 1: INITIALIZE
// Array S gets initialized with 0...N values
for (let z=0; z<N; z++) {
    S[z] = z;
}

// Secret key is copied over to match N size
for(let z=0, pwd_ix=0; z<N; z++, pwd_ix++) {
    pwd_ix = pwd_ix % secret.length;
    T[z] = secret[pwd_ix];
}
// logger {
logger.println(`original array = [${S.join(', ')}]`);
logger.println("j = " + j);
logger.println("i = " + i);
// }

// tracer {
tracer.set(S);
tracer.chart(chart);
tracer_T.set(T);
tracer_T.chart(chart_T);
Tracer.delay();
// }



// STEP 2: Initial permutation of S
for(let i=0; i < N; i++) {
    logger.println("(" + (j + S[i] + T[i]) + ")")
    j = (j + S[i] + T[i]) % N;
    // logger {
    logger.println("j = " + j);
    logger.println("i = " + i);
    // }
    // visualize {
    tracer.select(i);
    tracer.select(j);
    
    tracer_T.select(i);
    Tracer.delay();
    tracer_T.deselect(i);
    // }
    // SWAP
    swap(i, j, S);
}

// STEP 3: Stream Generation
i=0; j=0;
for(let ix=0; ix<STREAMSIZE; ix++) {
    i = (i+1) % N;
    j = (j + S[i]) % N;
    // visualize {
    tracer.select(i);
    tracer.select(j);
    Tracer.delay();
    //}
    
    // SWAP
    swap(i, j, S);
    
    const t = (S[i] + S[j]) % N;
    // visualize {
    tracer.select(t);
    Tracer.delay();
    //}
    
    k.push(S[t]);
    // logger {
    logger.println("t = " + t);
    stream_logger.println("Generated stream: " + k);
    // }
    // deselect visualize {
    tracer.deselect(t);
    // }
}

// [OPTIONAL] STEP 4: Encryption
if(plaintext !== "") {
    let converted_plaintext = 0;
    let ciphertext = "";
    let ciphertext_num = [];

    logger.println(plaintext.length);
    for(let i=0; i<plaintext.length && i<k.length; i++) {
        converted_plaintext = plaintext.charCodeAt(i);      
        
        ciphertext_num.push(converted_plaintext ^ k[i]);    // XOR
        ciphertext = ciphertext.concat(String.fromCharCode(ciphertext_num[i]));
    }

    stream_logger.println("Encrypted text: " + ciphertext);
    stream_logger.println("Encrypted text (numeric values): " + ciphertext_num);
}


// Utility functions {
function swap(elem1, elem2, array) {
    let temp = array[elem1];
    array[elem1] = array[elem2];
    array[elem2] = temp;
    
    // visualize {
    tracer.patch(elem1, array[elem1]);
    tracer.patch(elem2, array[elem2]);
    Tracer.delay();
    tracer.depatch(elem1);
    tracer.depatch(elem2);
    // }
    // deselect visualize {
    tracer.deselect(elem1);
    tracer.deselect(elem2);
    //}
    
    return;
}
// }