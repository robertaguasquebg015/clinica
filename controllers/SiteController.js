
export default class SiteController {

    constructor() {

        // Página inicial do hospital
        this.home = async (req, res) => {
            res.render('site/index');
        };

    }

}
