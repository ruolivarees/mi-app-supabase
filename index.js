import { createClient } from '@supabase/supabase-js'


const supabaseUrl = 'https://orwxdmbqvrkmuhjzfrmi.supabase.co' 
const supabaseKey = 'sb_publishable_RrBGKjiXvtRDI9aEZxwoog_9pkEqMww'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos de la tabla estudiantes:', data)
  }
}

obtenerEstudiantes()