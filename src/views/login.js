export default function Login() {
    return `
    
   <div class="container mx-auto w-3/4 mt-20 rounded-3xl shadow-lg overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-2">

            <div class="hidden lg:block">
                <img src="./src/assets/login.jpg" class="w-full h-full object-cover " alt="fondo">
            </div>

            <div class=" bg-white p-10">
                <h1 class="font-bold  text-gray-800 text-3xl py-2">Bienvenido a EduCaribe</h1>
                <p class="text-gray-800  text-1xl ">Inicia sesión para continuar con tu formación académica.</p>
                    <p class=" text-center text-1xl text-gray-600 py-6 ">Entrar como:</p>
                     <div class="text-center">
                          <button type="submit" class="btn-sign rounded-full border-2  border-gray-200 bg-gray-100 text-gray-800 text-xl p-5 py-2 ">
                           <i class="fa-solid fa-suitcase p-1 "></i>
                          Director 
                          </button>
                           <button type="submit" class="btn-sign rounded-full border-2  border-gray-200 bg-gray-100 text-gray-800 text-xl p-5 py-2 ">
                           <i class="fa-solid fa-person"></i>
                          Estudiante
                          </button>
                           <button type="submit" class="btn-sign rounded-full border-2  border-gray-200 bg-gray-100 text-gray-800 text-xl p-5 py-2 ">
                         <i class="fa-solid fa-gear"></i>
                          Admin
                          </button>
                        </div>
                        

                <form id="loginForm" action="#">
                    <div class="mb-4 ">
                        <label for="username" class="text-gray-800 font-bold">Usuario</label>
                        <input type="text" class="form-input rounded-xl w-full py-2 border-2 border-solid border-gray-500 p-2" id="username"
                            placeholder="Ingrese su usuario" required>
                    </div>


                    <div class="mb-4 ">
                        <label for="password" class="text-gray-800 font-bold">Contraseña</label>
                        <input type="password" class="form-input rounded-xl  border-2 border-solid border-gray-500 w-full py-2  p-2" id="password"
                            placeholder="Ingrese su contraseña" required>
                    </div>

            
                    <div class="grid">
                        <button type="submit" class="btn-sign rounded-full border-2 py-1 border-gray-900 bg-gray-800 text-white">Iniciar Sesión </button>
                    </div>
                       <p class=" text-center text-1xl text-gray-600 py-10 ">O continua con</p>
                        
                        <div class="text-center">
                          <button type="submit" class="btn-sign rounded-full border-2  border-gray-200 bg-gray-100 text-gray-800 text-xl p-5 py-2 ">
                           <i class="fa-solid fa-suitcase p-1 "></i>
                          Institucional 
                          </button>
                        </div>
                        <div>
                          <p class="text-center py-10 text-gray-700">© 2026 EduCaribe. Distrito de Barranquilla.</p>
                        </div>
                </form>
            </div>
        </div>
    </div>  
    `;
}