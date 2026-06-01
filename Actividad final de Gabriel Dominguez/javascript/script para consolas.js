function fconsola(){
            let edad = parseInt(document.getElementById ("edad").value);
            let compra = parseInt(document.getElementById ("compra").value);
        
            
            if (edad < 5)
            {alert(" ¡que buen regalo te hicieron de pequeño! ");}
            

            else if (edad >= 5 && edad <= 12 && compra <= 17)
            {alert(" ¡wow! muchos no tienen la misma suerte que tú ");}
            
            else if (edad >= 5 && edad <= 12 && compra >= 18)
            {alert(" la mayoria consigue su primera consola a esta edad ");}

            else if(edad > 12 && edad <= 60)
            {alert(" ¡esto que nunca es tarde para tener tu primera consola! ");}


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
