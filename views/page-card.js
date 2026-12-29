/* jshint node: true */
module.exports = function (template, specific, mixin, options) {
	return {
		name: 'PageCard',
		mixins: (mixin) ? [mixin] : undefined,
		props: {
			common: {
				type: Object,
				required: true
			},
			global: {
				type: Object,
				required: true
			}
		},
		data: function () {
			return {
				isLoaded: false,
				options: options,
				meta: specific.meta,
				specific: specific.body
			};
		},
		computed: {
			slug: function () {
				return (this.global.webconfig.params) ? this.global.webconfig.params.slug : this.$route.params.slug;
			},
			routeName: function () {
				return this.global.webconfig.routeName || this.$route.name;
			},
			name: function () {
				var languageCode = this.global.webconfig.languageCode,
					path = this.global.webconfig.routes[this.routeName + '_' + languageCode].url;

				return path.split('/')[1];
			},
			path: function () {
				return (this.global.webconfig.params) ? this.global.webconfig.params.category : this.$route.params.category;
			},
			image: function () {
				return encodeURIComponent(this.global.card.image);
			},
			category: function () {
				var choices = {
					'cafe-critique': 'Café critique',
					'mon-cerveau-et-moi': 'Mon Cerveau et Moi',
					'a-qui-tu-causes': 'À Qui tu Causes ?',
					'le-mot-du-jour': 'Le Mot du Jour',
					'l-esprit-critique': 'L\'Esprit Critique',
					'vite-fait': 'Vite Fait',
					'hygiene-mentale': 'Hygiene Mentale',
					'methode-z': 'Méthode Z',
					'minute-sapiens': 'Minute Sapiens',
					'science-clic': 'ScienceClic',
					'medifact': 'Medifact',
					'risque-alpha': 'Risque Alpha',
					'zetetique-et-autodefense-intelectuelle': 'Zététique et autodéfense intellectuelle',
					'philosophie-des-sciences': 'Philosophie des sciences'
				};
				return choices[this.path];
			}
		},
		beforeMount: function () {
			this.getCard();
		},
		mounted: function () {
			if (this.global.card && this.global.card.html) {
				this.global.card.html = this.transformAccent(this.global.card.html);
			}
		},
		beforeRouteEnter: function () {
			return function (vm) {
				vm.displayIframe();
			};
		},
		beforeRouteUpdate: function () {
			this.displayIframe();
		},
		methods: {
			displayIframe: function () {
				var vm = this;

				setTimeout(function () {
					vm.isLoaded = true;

					if (vm.global.isClient && vm.global.card.title) {
						document.title = vm.global.card.title + ' — ' + vm.global.card.number + ' | ' + vm.category;
					}
				}, 200);
			},
			transformAccent: function (value) {
				return value
					.replace(/(<h1>.*)(É)(.*<\/h1>)/g, '$1E$3')
					.replace(/(<h1>.*)(é)(.*<\/h1>)/g, '$1e$3')
					.replace(/(<h1>.*)(é)(.*<\/h1>)/g, '$1e$3')
					.replace(/(<h1>.*)(é)(.*<\/h1>)/g, '$1e$3')
					.replace(/(<h1>.*)(Ê)(.*<\/h1>)/g, '$1e$3')
					.replace(/(<h1>.*)(È)(.*<\/h1>)/g, '$1E$3')
					.replace(/(<h1>.*)(è)(.*<\/h1>)/g, '$1e$3')
					.replace(/(<h1>.*)(à)(.*<\/h1>)/g, '$1a$3')
					.replace(/(<span class="card__aside__category__title">.*)(É)(.*<\/span>)/g, '$1E$3')
					.replace(/(<span class="card__aside__category__title">.*)(é)(.*<\/span>)/g, '$1e$3')
					.replace(/(<span class="card__aside__category__title">.*)(é)(.*<\/span>)/g, '$1e$3')
					.replace(/(<span class="card__aside__category__title">.*)(è)(.*<\/span>)/g, '$1e$3')
					.replace(/(<span class="card__aside__category__title">.*)(À)(.*<\/span>)/g, '$1A$3');
			},
			getCard: function () {
				var vm = this,
					data = document.getElementsByClassName('page-card--iframe')[0],
					payload = data && data.getAttribute('data-fetch-card');

				if (payload) {
					this.global.card = JSON.parse(payload);
				} else {
					vm.global.card = {};
					NA.socket.emit('page-card--iframe', this.slug, this.path);
					NA.socket.once('page-card--iframe', function (card) {
						vm.global.card = card;
						vm.global.card.html = vm.transformAccent(vm.global.card.html);
					});
				}
			},
			backToCards: function (e) {
				this.$router.push({ path: '/' + this.name + '/' + this.path + '/' });
			}
		},
		template: template
	};
};