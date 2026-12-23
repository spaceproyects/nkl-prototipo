# Copia tus fotos con nombres limpios a la carpeta fotos-para-subir
# Ejecútalo desde la raíz del proyecto (donde está package.json):
#   powershell -ExecutionPolicy Bypass -File .\preparar-fotos.ps1
$origen = "src\assets\images"
$destino = "fotos-para-subir"
New-Item -ItemType Directory -Force -Path $destino | Out-Null
# Índice de TODAS las fotos que hay en src\assets\images y sus subcarpetas
$indice = @{}
Get-ChildItem -Path $origen -Recurse -File | ForEach-Object { $indice[$_.Name.ToLower()] = $_.FullName }
$mapa = [ordered]@{
  "BARREL talla_13.jpg" = "barrel-talla-13.jpg"
  "WIDE LEG talla_7.jpg" = "wide-leg-talla-7.jpg"
  "WIDE LEG DEMIN BRAND talla_13.jpg" = "wide-leg-demin-brand-talla-13.jpg"
  "PALAZZO talla_13.jpg" = "palazzo-talla-13.jpg"
  "LEGGINSCONTROL_ROSADOCREPÉ_talla-s.jpg" = "legginscontrol-rosadocrepe-talla-s.jpg"
  "LEGGINSCONTROL_GRISCLARO_talla-s.jpg" = "legginscontrol-grisclaro-talla-s.jpg"
  "LEGGINSVENUS_NEGRO_talla-l.jpg" = "legginsvenus-negro-talla-l.jpg"
  "LEGGINSVENUS_BEIGE_talla_m.jpg" = "legginsvenus-beige-talla-m.jpg"
  "LEGGINSPUSHUP_UNICOLORBLANCO_talla-l.jpg" = "legginspushup-unicolorblanco-talla-l.jpg"
  "LEGGINSPUSHUP_UNICOLORROSACREPÉ_talla-l.jpg" = "legginspushup-unicolorrosacrepe-talla-l.jpg"
  "LEGGINSPUSHUP_UNICOLORGRISCLARO_talla-s.jpg" = "legginspushup-unicolorgrisclaro-talla-s.jpg"
  "LEGGINSPUSHUP_UNICOLORROSACREPÉCLARO-talla-l.jpg" = "legginspushup-unicolorrosacrepeclaro-talla-l.jpg"
  "LEGGINSUNICOLOR_ROSADO_talla-m.jpg" = "legginsunicolor-rosado-talla-m.jpg"
  "LEGGINSUNICOLOR_BOLSILLO_LILA_talla-m.jpg" = "legginsunicolor-bolsillo-lila-talla-m.jpg"
  "GORRA_PLANA1.jpeg" = "gorra-plana1.jpg"
  "GORRA_PLANA2.jpeg" = "gorra-plana2.jpg"
  "GORRA_PLANA3.jpeg" = "gorra-plana3.jpg"
  "GORRA_PLANA4.jpeg" = "gorra-plana4.jpg"
  "GORRA_PLANA5.jpeg" = "gorra-plana5.jpg"
  "GORRA_PLANA6.jpeg" = "gorra-plana6.jpg"
  "GORRA_PLANA7.jpeg" = "gorra-plana7.jpg"
  "GORRA_CURVA1.jpeg" = "gorra-curva1.jpg"
  "GORRA_CURVA2.jpeg" = "gorra-curva2.jpg"
  "GORRA_CURVA3.jpg" = "gorra-curva3.jpg"
  "GORRA_CURVA4.jpeg" = "gorra-curva4.jpg"
  "GORRA_CURVA5.jpeg" = "gorra-curva5.jpg"
  "GORRA_CURVA6.jpeg" = "gorra-curva6.jpg"
  "GORRA_CURVA7.jpeg" = "gorra-curva7.jpg"
  "GORRA_CURVA8.jpeg" = "gorra-curva8.jpg"
  "GORRA_CURVA9.jpg" = "gorra-curva9.jpg"
  "GORRA_CURVA10.jpg" = "gorra-curva10.jpg"
  "GORRA_CURVA11.jpeg" = "gorra-curva11.jpg"
  "GORRA_CURVA12.jpg" = "gorra-curva12.jpg"
  "GORRA_CURVA13.jpeg" = "gorra-curva13.jpg"
  "GORRA_CURVA14.jpg" = "gorra-curva14.jpg"
  "GORRA_CURVA15.jpeg" = "gorra-curva15.jpg"
  "GORRA_CURVA16.jpg" = "gorra-curva16.jpg"
  "GORRA_CURVA17.jpg" = "gorra-curva17.jpg"
  "GORRA_CURVA18.jpg" = "gorra-curva18.jpg"
  "GORRA_TROCHAPURA1.jpeg" = "gorra-trochapura1.jpg"
  "GORRA_TROCHAPURA2.jpeg" = "gorra-trochapura2.jpg"
  "GORRA_TROCHAPURA3.jpg" = "gorra-trochapura3.jpg"
  "PERFUME_EXPLOSION_X.jpg" = "perfume-explosion-x.jpg"
  "PERFUME_VICTORIA’S_SECRET_PURE_SEDUCTION.jpeg" = "perfume-victoria-s-secret-pure-seduction.jpg"
  "PERFUME_AHMRA_UNISEX.jpg" = "perfume-ahmra-unisex.jpg"
  "PPERFUME_ARABE_OUD_BLACK_BY_PRESTIGE.jpeg" = "perfume-arabe-oud-black-by-prestige.jpg"
  "PERFUME_YUMMY_YUMMY.jpg" = "perfume-yummy-yummy.jpg"
  "PERFUME_ARABE_XCARLET.jpg" = "perfume-arabe-xcarlet.jpg"
  "PERFUME_ARABE_VOLERO_VOTAG.jpg" = "perfume-arabe-volero-votag.jpg"
  "CONJUNTOMIUMIU_TALLAUNICA_ROSADO.jpg" = "conjuntomiumiu-tallaunica-rosado.jpg"
  "CONJUTNOMIUMIU_TALLAUNICA_NEGRO.jpg" = "conjutnomiumiu-tallaunica-negro.jpg"
  "CONJUNTONYLON_UNICOLOR_VERDEOLIVACLARO_TALLA-S.jpg" = "conjuntonylon-unicolor-verdeolivaclaro-talla-s.jpg"
  "CONJUNTONYLON_UNICOLOR_NEGRO_TALLA-S.jpg" = "conjuntonylon-unicolor-negro-talla-s.jpg"
  "PANTALONETATRACK_NEGRO_TALLA-XL.jpg" = "pantalonetatrack-negro-talla-xl.jpg"
  "PANTALONETANITROFIT_M2_BLANCO_TALLA-XL.jpg" = "pantalonetanitrofit-m2-blanco-talla-xl.jpg"
  "PANTALONETANITROFIT_M2_NEGRO_TALLA-XL.jpg" = "pantalonetanitrofit-m2-negro-talla-xl.jpg"
  "CAMISAROLLINGCABALLERO_VERDEMILITAR_TALLA-XL.jpg" = "camisarollingcaballero-verdemilitar-talla-xl.jpg"
  "CAMISAROLLINGCABALLERO_NEGRO_TALLA-XL.jpg" = "camisarollingcaballero-negro-talla-xl.jpg"
  "JERSEYSMIILLOT_ADIDASJSY_TALLA-M_Y_TALLA-L_GRIS.jpg" = "jerseysmiillot-adidasjsy-talla-m-y-talla-l-gris.jpg"
  "JEANHUGOBOSS_AZULCONDETALLESNARANJA_TALLA-36.jpg" = "jeanhugoboss-azulcondetallesnaranja-talla-36.jpg"
  "JEANDSQUARED2_AZULCONDETALLESYPARCHESENTONONARANJA_TALLA-36.jpg" = "jeandsquared2-azulcondetallesyparchesentononaranja-talla-36.jpg"
  "JEANHUGO_AZULCONDETALLESYETIQUETADISTINTIVAROJA_TALLA-36.jpg" = "jeanhugo-azulcondetallesyetiquetadistintivaroja-talla-36.jpg"
  "JEANBOSS(MODELOMAINEREGULARFIT)_AZULOSCUROYNEGRODESLAVADO_TALLA-34Y36.jpg" = "jeanboss-modelomaineregularfit-azuloscuroynegrodeslavado-talla-34y36.jpg"
  "JEANHUGO_GRISDESVELADOYNEGROEFECTOACIDO_TALLA-32.jpg" = "jeanhugo-grisdesveladoynegroefectoacido-talla-32.jpg"
  "JEANDSQUARED2_AZULCONPARCHESYSALPICADURAS_TALLA-36 -38.jpg" = "jeandsquared2-azulconparchesysalpicaduras-talla-36-38.jpg"
}
$ok = 0; $faltan = @()
foreach ($k in $mapa.Keys) {
  $ruta = $indice[$k.ToLower()]
  if ($ruta) { Copy-Item -LiteralPath $ruta -Destination (Join-Path $destino $mapa[$k]) -Force; $ok++ } else { $faltan += $k }
}
Write-Host "Copiadas: $ok de $($mapa.Count)"
if ($faltan.Count -gt 0) { Write-Host "NO encontré estas fotos en $origen :"; $faltan | ForEach-Object { Write-Host " - $_" } }
