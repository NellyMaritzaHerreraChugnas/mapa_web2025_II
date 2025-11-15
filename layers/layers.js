var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" /> Departamento'
            });
var format_Provincia_2 = new ol.format.GeoJSON();
var features_Provincia_2 = format_Provincia_2.readFeatures(json_Provincia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincia_2.addFeatures(features_Provincia_2);
var lyr_Provincia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincia_2, 
                style: style_Provincia_2,
                popuplayertitle: 'Provincia',
                interactive: true,
    title: 'Provincia<br />\
    <img src="styles/legend/Provincia_2_0.png" /> AREQUIPA<br />\
    <img src="styles/legend/Provincia_2_1.png" /> CAMANA<br />\
    <img src="styles/legend/Provincia_2_2.png" /> CARAVELI<br />\
    <img src="styles/legend/Provincia_2_3.png" /> CASTILLA<br />\
    <img src="styles/legend/Provincia_2_4.png" /> CAYLLOMA<br />\
    <img src="styles/legend/Provincia_2_5.png" /> CONDESUYOS<br />\
    <img src="styles/legend/Provincia_2_6.png" /> ISLAY<br />\
    <img src="styles/legend/Provincia_2_7.png" /> LA UNION<br />\
    <img src="styles/legend/Provincia_2_8.png" /> <br />' });
var format_rios_quebradas_3 = new ol.format.GeoJSON();
var features_rios_quebradas_3 = format_rios_quebradas_3.readFeatures(json_rios_quebradas_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_quebradas_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_quebradas_3.addFeatures(features_rios_quebradas_3);
var lyr_rios_quebradas_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_quebradas_3, 
                style: style_rios_quebradas_3,
                popuplayertitle: 'rios_quebradas',
                interactive: true,
    title: 'rios_quebradas<br />\
    <img src="styles/legend/rios_quebradas_3_0.png" /> Quebrada Húmeda<br />\
    <img src="styles/legend/rios_quebradas_3_1.png" /> Quebrada Seca<br />\
    <img src="styles/legend/rios_quebradas_3_2.png" /> Río Principal<br />\
    <img src="styles/legend/rios_quebradas_3_3.png" /> Río Secundario<br />\
    <img src="styles/legend/rios_quebradas_3_4.png" /> <br />' });
var format_listado_iiee_arequipalistado_iiee_4 = new ol.format.GeoJSON();
var features_listado_iiee_arequipalistado_iiee_4 = format_listado_iiee_arequipalistado_iiee_4.readFeatures(json_listado_iiee_arequipalistado_iiee_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_listado_iiee_arequipalistado_iiee_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_listado_iiee_arequipalistado_iiee_4.addFeatures(features_listado_iiee_arequipalistado_iiee_4);
var lyr_listado_iiee_arequipalistado_iiee_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_listado_iiee_arequipalistado_iiee_4, 
                style: style_listado_iiee_arequipalistado_iiee_4,
                popuplayertitle: 'listado_iiee_arequipa-listado_iiee',
                interactive: true,
    title: 'listado_iiee_arequipa-listado_iiee<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_5.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_6.png" /> Escuela Superior Tecnológica<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_7.png" /> Inicial - Cuna<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_8.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_9.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_10.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_11.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_12.png" /> Primaria<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_13.png" /> Secundaria<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_14.png" /> Superior Formación Artística<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_15.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_16.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_17.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/listado_iiee_arequipalistado_iiee_4_18.png" /> <br />' });
var format_RVD_eje_5 = new ol.format.GeoJSON();
var features_RVD_eje_5 = format_RVD_eje_5.readFeatures(json_RVD_eje_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RVD_eje_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RVD_eje_5.addFeatures(features_RVD_eje_5);
var lyr_RVD_eje_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RVD_eje_5, 
                style: style_RVD_eje_5,
                popuplayertitle: 'RVD_eje',
                interactive: true,
    title: 'RVD_eje<br />\
    <img src="styles/legend/RVD_eje_5_0.png" /> Afirmado<br />\
    <img src="styles/legend/RVD_eje_5_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/RVD_eje_5_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/RVD_eje_5_3.png" /> Proyectado<br />\
    <img src="styles/legend/RVD_eje_5_4.png" /> Sin Afirmar<br />\
    <img src="styles/legend/RVD_eje_5_5.png" /> Trocha Carrozable<br />\
    <img src="styles/legend/RVD_eje_5_6.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_Provincia_2.setVisible(true);lyr_rios_quebradas_3.setVisible(true);lyr_listado_iiee_arequipalistado_iiee_4.setVisible(true);lyr_RVD_eje_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_Provincia_2,lyr_rios_quebradas_3,lyr_listado_iiee_arequipalistado_iiee_4,lyr_RVD_eje_5];
lyr_Departamento_1.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_Provincia_2.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'videos': 'videos', 'Wiki': 'Wiki', 'imagen': 'imagen', });
lyr_rios_quebradas_3.set('fieldAliases', {'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_listado_iiee_arequipalistado_iiee_4.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_RVD_eje_5.set('fieldAliases', {'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_Departamento_1.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_Provincia_2.set('fieldImages', {'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'videos': 'TextEdit', 'Wiki': 'TextEdit', 'imagen': 'ExternalResource', });
lyr_rios_quebradas_3.set('fieldImages', {'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_listado_iiee_arequipalistado_iiee_4.set('fieldImages', {'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_RVD_eje_5.set('fieldImages', {'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_Departamento_1.set('fieldLabels', {'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_Provincia_2.set('fieldLabels', {'COUNT': 'header label - always visible', 'FIRST_IDPR': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'header label - always visible', 'LAST_DCTO': 'header label - visible with data', 'LAST_LEY': 'header label - always visible', 'FIRST_FECH': 'header label - always visible', 'LAST_FECHA': 'header label - always visible', 'MIN_SHAPE_': 'header label - always visible', 'ha': 'header label - always visible', 'videos': 'header label - always visible', 'Wiki': 'header label - visible with data', 'imagen': 'header label - always visible', });
lyr_rios_quebradas_3.set('fieldLabels', {'Rasgo_Prin': 'header label - always visible', 'Rasgo_Secu': 'header label - always visible', 'Nombre': 'header label - always visible', 'Longitud': 'header label - always visible', });
lyr_listado_iiee_arequipalistado_iiee_4.set('fieldLabels', {'Código Modular': 'header label - always visible', 'Anexo': 'header label - always visible', 'Nombre de SS.EE.': 'header label - always visible', 'Ubigeo': 'header label - visible with data', 'Departamento': 'header label - always visible', 'Provincia': 'header label - always visible', 'Distrito': 'header label - always visible', 'Código DRE/UGEL': 'header label - visible with data', 'DRE / UGEL': 'header label - always visible', 'Centro Poblado': 'header label - always visible', 'Código Centro Poblado': 'header label - always visible', 'Código Local': 'header label - always visible', 'Dirección': 'header label - always visible', 'Nivel / Modalidad': 'header label - always visible', 'Gestion / Dependencia': 'header label - always visible', 'Altitud': 'header label - always visible', 'Fuente de coordenadas': 'header label - always visible', });
lyr_RVD_eje_5.set('fieldLabels', {'RODADURA': 'inline label - always visible', 'COD_DS11': 'header label - always visible', 'COD_DS12': 'header label - always visible', 'TRAY_DS12': 'header label - visible with data', 'TRAY_DS11': 'header label - always visible', 'UBIGEO': 'header label - always visible', 'DEP': 'header label - always visible', 'PROV': 'header label - always visible', 'COD_DEP': 'header label - always visible', 'COD_PROV': 'header label - always visible', 'LONG_KM': 'header label - visible with data', 'OBS': 'header label - always visible', 'SENTIDO': 'header label - always visible', 'BASE': 'header label - always visible', 'DATA': 'header label - always visible', 'FECHA_ACTU': 'header label - always visible', 'FUENTE': 'header label - always visible', 'COD_RODADU': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'CAPITAL': 'header label - always visible', });
lyr_RVD_eje_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});