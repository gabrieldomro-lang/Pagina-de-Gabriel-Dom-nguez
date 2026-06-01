function fencuesta(){
            let encuesta = document.getElementById("encuesta").value;
            alert(" ¡VAYA! " + encuesta + " ¡es una gran opcion, que buen gusto tienes! ");
        };

        let imagenes= document.getElementsByTagName('img');

        function focultar(){
            for (i=0; i < imagenes.length; i++){
                //imagenes[i].style.visibility ='hidden';
                imagenes[i].style.display = 'none';
            }
        }

        function fmostrar(){
            for (i=0; i < imagenes.length; i++){
                //imagenes[i].style.visibility ='visible';
                imagenes[i].style.display = '';
            }
        }

        let img = 0; 

        function finicio(){
            for (i=1; i < imagenes.length; i++){
                imagenes[i].style.display = 'none';
            }
        }
        
        function fcambiar(){
            imagenes[img].style.display = 'none';
            if (img == imagenes.length - 1){
                img = 0;
            } else {
                img++;
            }

            imagenes[img].style.display = '';  
        }