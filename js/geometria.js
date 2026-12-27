document.getElementById("clasificar").style.display = "none";
document.getElementById("boton-calcular").style.backgroundColor = "#f0c419";
document.getElementById("boton-clasificar").style.backgroundColor = "#f5f5f5";

function cambiarCalcular()
{
  document.getElementById("clasificar").style.display = "none";
  document.getElementById("calcular").style.display = "block";
  document.getElementById("boton-calcular").style.backgroundColor = "#f0c419";
  document.getElementById("boton-clasificar").style.backgroundColor = "#f5f5f5";
}

function cambiarClasificar()
{
  document.getElementById("calcular").style.display = "none";
  document.getElementById("clasificar").style.display = "block";
  document.getElementById("boton-clasificar").style.backgroundColor = "#f0c419";
  document.getElementById("boton-calcular").style.backgroundColor = "#f5f5f5";
}

function formatearExacto(num, tolerancia = 1e-4)
{
  if (Math.abs(num) < tolerancia) return "0";

  const signo = num < 0 ? "-" : "";
  const abs = Math.abs(num);

  if (Math.abs(abs - Math.round(abs)) < tolerancia)
  {
    return signo + Math.round(abs);
  }

  for (let den = 2; den <= 24; den++)
  {
    const numFrac = Math.round(abs * den);
    if (Math.abs(abs - numFrac / den) < tolerancia)
    {
      return `${signo}${numFrac}/${den}`;
    }
  }

  const raices = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
  for (const r of raices)
  {
    const sqrtR = Math.sqrt(r);
    for (let den = 1; den <= 12; den++)
    {
      const a = Math.round((abs * den) / sqrtR);
      if (a === 0) continue;

      const aprox = (a * sqrtR) / den;
      if (Math.abs(abs - aprox) < tolerancia)
      {
        const coef = a === 1 ? "" : a;
        const base = `${signo}${coef}√${r}`;
        return den === 1 ? base : `${base}/${den}`;
      }
    }
  }

  return Number(num.toFixed(3)).toString();
}



function simetriaPlano()
{
  matrixBN = math.matrix([[1, 0, 0], [0, 1, 0], [0, 0, -1]]);
  vectorNormal = [evaluar(document.getElementById("sp_x").value),
     evaluar(document.getElementById("sp_y").value), 
     evaluar(document.getElementById("sp_z").value)];

  indep = evaluar(document.getElementById("sp_p").value);

  desplazamiento = [evaluar(document.getElementById("sp_vx").value),
    evaluar(document.getElementById("sp_vy").value), 
    evaluar(document.getElementById("sp_vz").value)];

  if(math.round(math.multiply(desplazamiento, vectorNormal), 5) !== 0)
  {
    alert("Translation vector must be parallel to the plane")
  }

  else
  {
    //Calculamos la base
    v1 = encontrarVectorPlano(vectorNormal);
    v3 = vectorNormal;
    v2 = math.cross(v1, v3);

    matrixBcBn = math.matrix([v1, v2, v3]);
    matrixBnBc = math.inv(matrixBcBn);

    //Matriz en base canonica de la aplicacion lineal
    matrizCanonica = math.multiply(math.multiply(matrixBnBc, matrixBN), matrixBcBn);

    puntoPlano = math.lusolve(math.matrix([vectorNormal, vectorNormal, vectorNormal]), math.matrix([indep, indep, indep]));

    resultadoAplicacionLineal = math.multiply(matrizCanonica, puntoPlano)

    desplazamiento = math.matrix([desplazamiento]);

    //Desplazamiento
    o = math.subtract(math.add(puntoPlano, math.transpose(desplazamiento)), resultadoAplicacionLineal)

    document.getElementById("sp_matriz").innerHTML = "";
    document.getElementById("sp_indep").innerHTML = "";

    document.getElementById("sp_out").style.display = "block";

    for(i = 0; i < 3; i++)
    {
      document.getElementById("sp_indep").innerHTML += "<tr> <td>" +   formatearExacto(o.get([i, 0]))   +"</td>  </tr>";
    }

    for(i = 0; i < 3; i++)
    {
      document.getElementById("sp_matriz").innerHTML += "<tr id = 'sp_fila" + i + "'></tr>";
      for(j = 0; j < 3; j++)
      {
        document.getElementById("sp_fila" + i).innerHTML += "<td>" + formatearExacto(matrizCanonica.get([i, j])) + "</td>";
      }
    }
  }

}

function movimientoHelicoidal()
{
  angulo = evaluar(document.getElementById("mh_an").value);
  matrixBN = math.matrix([[1, 0, 0], [0, cos(angulo), -sin(angulo)], [0, sin(angulo), cos(angulo)]]);

  sentido = document.getElementById("mh_sen").value;

  vectorRecta = [evaluar(document.getElementById("mh_rx").value),
     evaluar(document.getElementById("mh_ry").value), 
     evaluar(document.getElementById("mh_rz").value)];

  desplazamiento = [evaluar(document.getElementById("mh_vx").value),
    evaluar(document.getElementById("mh_vy").value), 
    evaluar(document.getElementById("mh_vz").value)];

  punto = [evaluar(document.getElementById("mh_px").value),
    evaluar(document.getElementById("mh_py").value), 
    evaluar(document.getElementById("mh_pz").value)];

  vectorial = math.cross(desplazamiento, vectorRecta)

  if(!(math.round(vectorial[0], 5) == 0 && math.round(vectorial[1], 5) == 0 && math.round(vectorial[2], 5) == 0))  
  {
    alert("Translation vector must be parallel to the line")
  }

  else
  {
    //Calculamos la base ortonormal
    v1 = vectorRecta;
    v2 = encontrarVectorPlano(vectorRecta);
    v3 = math.cross(v1, v2);

    //Normalizamos
    e1 = math.divide(v1, math.norm(v1))
    e2 = math.divide(v2, math.norm(v2))
    e3 = math.divide(v3, math.norm(v3))

    matrixBcBn = math.matrix([e1, e2, e3]);
    matrixBnBc = math.transpose(matrixBcBn);

    if(sentido == "-" && math.det(matrixBnBc) < 0)
    {
      matrixBcBn = math.matrix([e1, e3, e2]);
      matrixBnBc = math.transpose(matrixBcBn);
    }

    else if(sentido == "+" && math.det(matrixBnBc) > 0)
    {
      matrixBcBn = math.matrix([e1, e3, e2]);
      matrixBnBc = math.transpose(matrixBcBn);
    }

    //Matriz en base canonica de la aplicacion lineal
    matrizCanonica = math.multiply(math.multiply(matrixBnBc, matrixBN), matrixBcBn);

    punto = math.matrix([punto]);
    punto = math.transpose(punto);

    resultadoAplicacionLineal = math.multiply(matrizCanonica, punto);

    desplazamiento = math.matrix([desplazamiento]);

    //Desplazamiento
    o = math.subtract(math.add(punto, math.transpose(desplazamiento)), resultadoAplicacionLineal)

    document.getElementById("mh_matriz").innerHTML = "";
    document.getElementById("mh_indep").innerHTML = "";

    document.getElementById("mh_out").style.display = "block";


    for(i = 0; i < 3; i++)
    {
      document.getElementById("mh_indep").innerHTML += "<tr> <td>" +   formatearExacto(o.get([i, 0]))   +"</td>  </tr>";
    }

    for(i = 0; i < 3; i++)
    {
      document.getElementById("mh_matriz").innerHTML += "<tr id = 'mh_fila" + i + "'></tr>";
      for(j = 0; j < 3; j++)
      {
        document.getElementById("mh_fila" + i).innerHTML += "<td>" + formatearExacto(matrizCanonica.get([i, j])) + "</td>";
      }
    }

    
  }

}

function simetriaRotatoria()
{
  angulo = evaluar(document.getElementById("sr_an").value);
  matrixBN = math.matrix([[-1, 0, 0], [0, cos(angulo), -sin(angulo)], [0, sin(angulo), cos(angulo)]]);

  sentido = document.getElementById("sr_sen").value;

  vectorRecta = [evaluar(document.getElementById("sr_rx").value),
     evaluar(document.getElementById("sr_ry").value), 
     evaluar(document.getElementById("sr_rz").value)];

  punto = [evaluar(document.getElementById("sr_px").value),
    evaluar(document.getElementById("sr_py").value), 
    evaluar(document.getElementById("sr_pz").value)];


  //Calculamos la base ortonormal
  v1 = vectorRecta;
  v2 = encontrarVectorPlano(vectorRecta);
  v3 = math.cross(v1, v2);

  //Normalizamos
  e1 = math.divide(v1, math.norm(v1))
  e2 = math.divide(v2, math.norm(v2))
  e3 = math.divide(v3, math.norm(v3))

  matrixBcBn = math.matrix([e1, e2, e3]);
  matrixBnBc = math.transpose(matrixBcBn);

  if(sentido == "-" && math.det(matrixBnBc) < 0)
  {
    matrixBcBn = math.matrix([e1, e3, e2]);
    matrixBnBc = math.transpose(matrixBcBn);
  }

  else if(sentido == "+" && math.det(matrixBnBc) > 0)
  {
    matrixBcBn = math.matrix([e1, e3, e2]);
    matrixBnBc = math.transpose(matrixBcBn);
  }

  //Matriz en base canonica de la aplicacion lineal
  matrizCanonica = math.multiply(math.multiply(matrixBnBc, matrixBN), matrixBcBn);

  punto = math.matrix([punto]);
  punto = math.transpose(punto);

  resultadoAplicacionLineal = math.multiply(matrizCanonica, punto);

  //Desplazamiento
  o = math.subtract(punto, resultadoAplicacionLineal)

  document.getElementById("sr_matriz").innerHTML = "";
  document.getElementById("sr_indep").innerHTML = "";

  document.getElementById("sr_out").style.display = "block";


  for(i = 0; i < 3; i++)
  {
    document.getElementById("sr_indep").innerHTML += "<tr> <td>" +   formatearExacto(o.get([i, 0]))   +"</td>  </tr>";
  }

  for(i = 0; i < 3; i++)
  {
    document.getElementById("sr_matriz").innerHTML += "<tr id = 'sr_fila" + i + "'></tr>";
    for(j = 0; j < 3; j++)
    {
      document.getElementById("sr_fila" + i).innerHTML += "<td>" + formatearExacto(matrizCanonica.get([i, j])) + "</td>";
    }
  }

  
}

function clasificarMovimiento()
{
  matriz = math.matrix(
  [
    [evaluar(document.getElementById("m11").value), evaluar(document.getElementById("m12").value), evaluar(document.getElementById("m13").value)],
    [evaluar(document.getElementById("m21").value), evaluar(document.getElementById("m22").value), evaluar(document.getElementById("m23").value)],
    [evaluar(document.getElementById("m31").value), evaluar(document.getElementById("m32").value), evaluar(document.getElementById("m33").value)]
  ]);

  o = math.matrix([[evaluar(document.getElementById("cl_o1").value), evaluar(document.getElementById("cl_o2").value), evaluar(document.getElementById("cl_o3").value)]]);

  A = math.subtract(matriz, math.identity(3));
  B = math.matrix([[-o.get([0, 0])], [-o.get([0, 1])], [-o.get([0, 2])]]);

  AE = math.matrix([[A.get([0, 0]), A.get([0, 1]), A.get([0, 2]), -o.get([0, 0])],
  [A.get([1, 0]), A.get([1, 1]), A.get([1, 2]), -o.get([0, 1])],
  [A.get([2, 0]), A.get([2, 1]), A.get([2, 2]), -o.get([0, 2])]])

  rgA = rangoMatriz(A);
  rgAE = rangoMatriz(AE);
  
  resultado = "";

  if(math.deepEqual(math.multiply(matriz, math.transpose(matriz)), math.identity(3)))
  {
    if(rgA == rgAE)  //Hay puntos fijos
    {
      if(rgA == 0)   //Todos son fijos: Identidad
      {
        resultado += "Identity";
      }

      if(rgA == 1)  //Un plano es fijo: Simetría especular respecto de plano
      {
        autovalores = math.map(math.eigs(math.add(A, math.identity(3))).values, val => math.round(val, 2));
        vectorRecta = math.column(math.eigs(matriz).vectors, autovalores.toArray().indexOf(-1));  //Buscamos la recta normal
        vectorRecta = simplificarVector(vectorRecta);

        vectorRecta = math.transpose(vectorRecta);
        vectorRecta = vectorRecta.toArray();

        
        puntoFijo = math.transpose(resolverSistemaQR(A, B)).toArray();

        D = vectorRecta[0][0]*puntoFijo[0][0] + vectorRecta[0][1]*puntoFijo[0][1] + vectorRecta[0][2]*puntoFijo[0][2];
        resultado += "Reflection across the plane " + formatearExacto(vectorRecta[0][0]) + "x + " + formatearExacto(vectorRecta[0][1]) +
        "y + " + formatearExacto(vectorRecta[0][2]) + "z = " + formatearExacto(D);
      }

      else if(rgA == 2)   //Una recta es fija: Giro respecto de recta
      {
        autovalores = math.map(numeric.eig(matriz.toArray()).lambda.x, val => math.round(val, 2));
        i = autovalores.indexOf(1);
        autovectores = numeric.eig(matriz.toArray()).E.x;

        vectorRecta = math.matrix([[autovectores[0][i]], [autovectores[1][i]], [autovectores[2][i]]])
        
        v1 = math.transpose(simplificarVector(vectorRecta)).toArray()[0];
        v2 = encontrarVectorPlano(v1);
        v3 = math.cross(v1, v2);

        //Normalizamos
        e1 = math.divide(v1, math.norm(v1))
        e2 = math.divide(v2, math.norm(v2))
        e3 = math.divide(v3, math.norm(v3))
        puntoFijo = math.transpose(resolverSistemaQR(A, B)).toArray();

        matrixBcBn = math.matrix([e1, e2, e3]);
        matrixBnBc = math.transpose(matrixBcBn);

        sentido = "";

        if(math.det(matrixBnBc) > 0)
        {
          sentido = "-v";
        }

        else
        {
          sentido = "+v";
        }

        matrizFBN = math.multiply(matrixBcBn, math.multiply(math.add(A, math.identity(3)), matrixBnBc));
        angulo = acos(matrizFBN.get([1, 1]));
        if(matrizFBN.get([2, 1]) < 0)
        {
          angulo = 360 - angulo;
        }

        resultado += "Rotation of " + formatearExacto(angulo) + " degrees about r: x = " + formatearExacto(puntoFijo[0][0]) + " + " + formatearExacto(v1[0]) + "t" +
        "; y = " + formatearExacto(puntoFijo[0][1]) + " + " + formatearExacto(v1[1]) + "t; z = " + formatearExacto(puntoFijo[0][2]) + " + " + formatearExacto(v1[2]) + "t with orientation " + sentido;
        

      }

      else if(rgA == 3)  //Hay un punto fijo: Simetria central o rotatoria
      {
        if(math.deepEqual(math.multiply(matriz, -1), math.identity(3)))
        {
          resultado += "Point reflection (central inversion).";
        }

        else  //Simetria rotatoria
        {
          autovalores = math.map(numeric.eig(matriz.toArray()).lambda.x, val => math.round(val, 2));
          i = autovalores.indexOf(-1);
          autovectores = numeric.eig(matriz.toArray()).E.x;

          vectorRecta = math.matrix([[autovectores[0][i]], [autovectores[1][i]], [autovectores[2][i]]])
          
          v1 = math.transpose(simplificarVector(vectorRecta)).toArray()[0];
          v2 = encontrarVectorPlano(v1);
          v3 = math.cross(v1, v2);

          //Normalizamos
          e1 = math.divide(v1, math.norm(v1))
          e2 = math.divide(v2, math.norm(v2))
          e3 = math.divide(v3, math.norm(v3))
          puntoFijo = math.transpose(resolverSistemaQR(A, B)).toArray();

          matrixBcBn = math.matrix([e1, e2, e3]);
          matrixBnBc = math.transpose(matrixBcBn);

          sentido = "";

          if(math.det(matrixBnBc) > 0)
          {
            sentido = "-v";
          }

          else
          {
            sentido = "+v";
          }

          matrizFBN = math.multiply(matrixBcBn, math.multiply(math.add(A, math.identity(3)), matrixBnBc));
          angulo = acos(matrizFBN.get([1, 1]));
          if(matrizFBN.get([2, 1]) < 0)
          {
            angulo = 360 - angulo;
          }

          D = v1[0]*puntoFijo[0][0] + v1[1]*puntoFijo[0][1] + v1[2]*puntoFijo[0][2];

          resultado += "Rotational symmetry: " + formatearExacto(angulo) + " degrees about r: x = " + formatearExacto(puntoFijo[0][0]) + " + " + formatearExacto(v1[0]) + "t" +
          "; y = " + formatearExacto(puntoFijo[0][1]) + " + " + formatearExacto(v1[1]) + "t; z = " + formatearExacto(puntoFijo[0][2]) + " + " + formatearExacto(v1[2]) + "t with orientation " + sentido +
          " and reflection across the plane " + formatearExacto(v1[0]) + "x + " + formatearExacto(v1[1]) + "y + " + formatearExacto(v1[2]) + "z = " + formatearExacto(D);

        }
      }
    }

    else  //Movimientos con traslacion
    {
      A2 = math.multiply(A, A);
      B2 = math.multiply(A, B);

      if(rgA == 0)  //Traslacion
      {
        resultado = "Translation by v = (" + formatearExacto(o.get([0, 0])) + ", " + formatearExacto(o.get([0, 1])) + ", " + formatearExacto(o.get([0, 2])) + ")";
      }

      else if(rgA == 1)  //Simetria desliante respecto de plano
      {
        autovalores = math.map(math.eigs(math.add(A, math.identity(3))).values, val => math.round(val, 2));
        vectorRecta = math.column(math.eigs(matriz).vectors, autovalores.toArray().indexOf(-1));  //Buscamos la recta normal
        vectorRecta = simplificarVector(vectorRecta);

        vectorRecta = math.transpose(vectorRecta);
        vectorRecta = vectorRecta.toArray();

        
        puntoPlano = resolverSistemaQR(A2, B2);
        imagenPlano = math.add(math.transpose(o), math.multiply(matriz, puntoPlano));
        desplazamiento = math.subtract(imagenPlano, puntoPlano);
        puntoPlano = math.transpose(puntoPlano).toArray();
        desplazamiento = math.transpose(desplazamiento).toArray();
        D = vectorRecta[0][0]*puntoPlano[0][0] + vectorRecta[0][1]*puntoPlano[0][1] + vectorRecta[0][2]*puntoPlano[0][2];

        
        resultado += "Glide reflection across the plane " + formatearExacto(vectorRecta[0][0]) + "x + " + formatearExacto(vectorRecta[0][1]) +
        "y + " + formatearExacto(vectorRecta[0][2]) + "z = " + formatearExacto(D) + " with translation vector " +
        "v = (" + formatearExacto(desplazamiento[0][0]) + ", " + formatearExacto(desplazamiento[0][1]) + ", " + formatearExacto(desplazamiento[0][2]) + ")";
      }

      else if(rgA == 2) //Helicoidal
      {
        autovalores = math.map(numeric.eig(matriz.toArray()).lambda.x, val => math.round(val, 2));
        i = autovalores.indexOf(1);
        autovectores = numeric.eig(matriz.toArray()).E.x;

        vectorRecta = math.matrix([[autovectores[0][i]], [autovectores[1][i]], [autovectores[2][i]]])
        
        v1 = math.transpose(simplificarVector(vectorRecta)).toArray()[0];
        v2 = encontrarVectorPlano(v1);
        v3 = math.cross(v1, v2);

        //Normalizamos
        e1 = math.divide(v1, math.norm(v1))
        e2 = math.divide(v2, math.norm(v2))
        e3 = math.divide(v3, math.norm(v3))
        puntoRecta = resolverSistemaQR(A2, B2);

        matrixBcBn = math.matrix([e1, e2, e3]);
        matrixBnBc = math.transpose(matrixBcBn);

        sentido = "";

        if(math.det(matrixBnBc) > 0)
        {
          sentido = "-v";
        }

        else
        {
          sentido = "+v";
        }

        matrizFBN = math.multiply(matrixBcBn, math.multiply(math.add(A, math.identity(3)), matrixBnBc));
        angulo = acos(matrizFBN.get([1, 1]));
        if(matrizFBN.get([2, 1]) < 0)
        {
          angulo = 360 - angulo;
        }

        imagenRecta = math.add(math.transpose(o), math.multiply(matriz, puntoRecta));
        desplazamiento = math.subtract(imagenRecta, puntoRecta);
        puntoRecta = math.transpose(puntoRecta).toArray();
        desplazamiento = math.transpose(desplazamiento).toArray();

        resultado += "Screw motion: Rotation of " + formatearExacto(angulo) + " degrees about r: x = " + formatearExacto(puntoRecta[0][0]) + " + " + formatearExacto(v1[0]) + "t" +
        "; y = " + formatearExacto(puntoRecta[0][1]) + " + " + formatearExacto(v1[1]) + "t; z = " + formatearExacto(puntoRecta[0][2]) + " + " + formatearExacto(v1[2]) + "t with orientation " + sentido +
        " and translation vector w = (" + formatearExacto(desplazamiento[0][0]) + ", " + formatearExacto(desplazamiento[0][1]) + ", " + formatearExacto(desplazamiento[0][2]) + ")";
      }
    }
  }

  else
  {
    resultado = "It's not a rigid motion";
  }

  

  document.getElementById("cl_out").innerHTML = resultado;


  
}

function resolverSistemaQR(A, B) 
{
  const { Q, R } = math.qr(A);

  const QtB = math.multiply(math.transpose(Q), B);

  const X = math.usolve(R, QtB);

  return X;
}

function simplificarVector(vectorColumna)
{
  menorComponente = vectorColumna.get([0, 0]);
  for(i = 0; i < 3; i++)
  {
    if((vectorColumna.get([i, 0]) < menorComponente && math.round(vectorColumna.get([i, 0]), 5) !== 0 ) || math.round(menorComponente, 5) === 0)
    {
      menorComponente = vectorColumna.get([i, 0]);
    }

  }

  res = math.matrix([ [vectorColumna.get([0, 0])/menorComponente], [vectorColumna.get([1, 0])/menorComponente], [vectorColumna.get([2, 0])/menorComponente] ]);
  return res;
}



function encontrarVectorPlano(vectorNormal)
{
  //Buscamos otro vector que vaya a ser linealmente independiente al que tenemos para hacer producto vectorial
  if(vectorNormal[0] !== 0)
  {
    v = [0, 0, 1]
  }

  else
  {
    v = [1, 0, 0]
  }

  return math.cross(vectorNormal, v);
}

function evaluar(v)
{
  v = v.trim();
  v = v.replace(/sqrt/g, "Math.sqrt");

  return eval(v);
  
}

function sin(n)   //Funciones para seno, coseno y tangente en grados
{
  return Math.sin(n*Math.PI/180);
}

function cos(n)
{
  return Math.cos(n*Math.PI/180);
}

function tan(n)
{
  return Math.tan(n*Math.PI/180);
}

function asin(n)
{
  return math.asin(n)*180/Math.PI;
}

function acos(n)
{
  return math.acos(n)*180/Math.PI;
}

function rangoMatriz(matrix) 
{
  if(math.deepEqual(matrix, math.identity(3)))
  {
    return 0;
  }

  else
  {
    const r = rref(matrix); 
    const filas = r.toArray(); 

    let rango = filas.filter(fila => !fila.every(val => math.round(val, 5) === 0)).length;
    return rango;
  }
  
}

function rref(matrix) 
{
  let A = math.clone(matrix).toArray(); 
  let filas = A.length, columnas = A[0].length;
  let filaPivote = 0;

  for (let col = 0; col < columnas; col++) {
      
      let i = filaPivote;
      while (i < filas && math.round(A[i][col], 5) === 0) i++;

      if (i === filas) continue; 

     
      [A[filaPivote], A[i]] = [A[i], A[filaPivote]];

      
      let factor = A[filaPivote][col];
      A[filaPivote] = A[filaPivote].map(x => x / factor);

      
      for (let j = 0; j < filas; j++) {
          if (j !== filaPivote && math.round(A[j][col], 5) !== 0) {
              let factor2 = A[j][col];
              A[j] = A[j].map((x, k) => x - factor2 * A[filaPivote][k]);
          }
      }

      filaPivote++; 
      if (filaPivote === filas) break; 
  }

  return math.matrix(A); 
}